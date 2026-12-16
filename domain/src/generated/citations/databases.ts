// GENERATED FILE - DO NOT EDIT.
// Produced by domain/scripts/generate-citations.mjs from docs/research/practice/.
// To change a claim, a grade or a source, edit the ledger and regenerate:
//     npm run generate:citations
// Area: databases

import type { PracticeCitation } from '../practice-citations.js';

export const citations: Readonly<Record<string, PracticeCitation[]>> = {
    "After which call did every reported bug occur?": [
        {
            "area": "databases",
            "claimId": "databases-40",
            "claim": "Most reported file-system crash-consistency bugs reproduce with three or fewer operations on a fresh file system, and all of them follow an fsync-related call",
            "grade": "moderate",
            "boundary": "Linux file-system bugs reported over five years to 2018, not database bugs",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Finding Crash-Consistency Bugs with Bounded Black-Box Crash Testing",
                    "url": "https://consensus.app/papers/details/776ebe234f8454a5b24cd2ab60462d77/?utm_source=claude_desktop",
                    "authors": "Jayashree Mohan et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How close can five knobs get to fully tuned?": [
        {
            "area": "databases",
            "claimId": "databases-126",
            "claim": "Tuning five knobs reaches 99 percent of the performance the best configuration of many knobs reaches, on Cassandra under YCSB and again on PostgreSQL",
            "grade": "moderate",
            "boundary": "YCSB workload A on Cassandra, then other workloads and PostgreSQL [132]. Which five differs by workload",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Too Many Knobs to Tune? Towards Faster Database Tuning by Pre-selecting Important Knobs",
                    "url": "https://consensus.app/papers/details/744bbaee130a5320a1401ae47163882c/?utm_source=claude_desktop",
                    "authors": "Konstantinos Kanellis et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How common is that in open source?": [
        {
            "area": "databases",
            "claimId": "databases-29",
            "claim": "Referential integrity constraints and stored procedures are rarely used in the open-source database applications studied",
            "grade": "moderate",
            "boundary": "The same ten open-source applications as [31]; [46] finds the same scarcity in six schema histories. Open source, not industry",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "An empirical analysis of the co-evolution of schema and code in database applications",
                    "url": "https://consensus.app/papers/details/41e28df521265f198216524b399afc00/?utm_source=claude_desktop",
                    "authors": "Dong Qiu et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "How common were blocking schema changes over six years?": [
        {
            "area": "databases",
            "claimId": "databases-32",
            "claim": "Blocking schema-change operations were very common across 1,499 changes over six years in one industrial system, and not all of them caused observable downtime",
            "grade": "moderate",
            "boundary": "One Brazilian industrial system, 1,499 atomic changes over six years, zero citations. Whether a blocking operation caused downtime was inferred, not measured directly",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Assessing the Occurrence of Blocking Operations in Database Schema Evolution: A Case Study",
                    "url": "https://consensus.app/papers/details/cc1224dc92495a57bdcaa54649ef398f/?utm_source=claude_desktop",
                    "authors": "W. Lawrence et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How did 93 real fixes of that kind turn out?": [
        {
            "area": "databases",
            "claimId": "databases-115",
            "claim": "Developers of database applications prefer to prevent concurrency bugs rather than live with them, and fix real ones with ad hoc solutions that are complicated and often not fully correct, because the engine gives them little support",
            "grade": "moderate",
            "boundary": "93 real-world concurrency bugs in database applications running under weaker isolation [123]. Application-side; which level a workload needs stays with system design",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Developer's Responsibility or Database's Responsibility? Rethinking Concurrency Control in Databases",
                    "url": "https://consensus.app/papers/details/4ba662dae0335724b01a8b765249eb9d/?utm_source=claude_desktop",
                    "authors": "Chao-Wei Cheng et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did 93 such real fixes turn out?": [
        {
            "area": "databases",
            "claimId": "databases-115",
            "claim": "Developers of database applications prefer to prevent concurrency bugs rather than live with them, and fix real ones with ad hoc solutions that are complicated and often not fully correct, because the engine gives them little support",
            "grade": "moderate",
            "boundary": "93 real-world concurrency bugs in database applications running under weaker isolation [123]. Application-side; which level a workload needs stays with system design",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Developer's Responsibility or Database's Responsibility? Rethinking Concurrency Control in Databases",
                    "url": "https://consensus.app/papers/details/4ba662dae0335724b01a8b765249eb9d/?utm_source=claude_desktop",
                    "authors": "Chao-Wei Cheng et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did durability bugs from that mostly show up?": [
        {
            "area": "databases",
            "claimId": "databases-38",
            "claim": "Durability bugs in production engines manifest as data loss, inconsistency, log corruption and unavailability, and are triggered by faults during file-system or kernel calls; a targeted tester found 48 unknown ones, eight with CVEs",
            "grade": "moderate",
            "boundary": "Four widely used engines for the 43 studied bugs, eight for the 48 new; fault injection at file-system and kernel calls",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Fawkes: Finding Data Durability Bugs in DBMSs via Recovered Data State Verification",
                    "url": "https://consensus.app/papers/details/904e66f10b865e238a37d9b903a87ed7/?utm_source=claude_desktop",
                    "authors": "Zhiyong Wu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How did four audited applications compare?": [
        {
            "area": "databases",
            "claimId": "databases-99",
            "claim": "Real PostgreSQL databases miss the declarative constraints their data needs: of four applications inspected through the system catalog, only one had any CHECK constraint, and all four were missing uniqueness, foreign key and not-null constraints",
            "grade": "moderate",
            "boundary": "Four programs, three open source, on PostgreSQL, detected by catalog queries [101]. Consistent with [31] and [46] on foreign keys",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "The Usage of Declarative Integrity Constraints in the SQL Databases of Some Existing Software",
                    "url": "https://consensus.app/papers/details/aca5a72237005baba225e790eab083ab/?utm_source=claude_desktop",
                    "authors": "Erki Eessaar",
                    "year": 2021
                }
            ]
        }
    ],
    "How did SQL tasks compare in 20 projects?": [
        {
            "area": "databases",
            "claimId": "databases-54",
            "claim": "SQL development tasks take significantly longer to complete and need significantly more code changes than tasks without SQL, across 20 Apache projects",
            "grade": "moderate",
            "boundary": "20 Apache projects; time-to-completion and code churn per task",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Studying the characteristics of SQL-related development tasks: An empirical study",
                    "url": "https://consensus.app/papers/details/45725edd5daf518cb99bd01576891b9f/?utm_source=claude_desktop",
                    "authors": "D. A. D. Costa et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did the measured gain change with database size?": [
        {
            "area": "databases",
            "claimId": "databases-11",
            "claim": "The N+1 query pattern is prevalent in ORM applications, and batching the N queries into one improves performance by up to 7.67x, with the gain growing as the database grows",
            "grade": "moderate",
            "boundary": "Eight JavaScript projects on the Sequelize ORM, 44 N+1 pairs. The 7.67x and 38.58x are maxima at growing database sizes",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "reformulator: Automated Refactoring of the N+1 Problem in Database-Backed Applications",
                    "url": "https://consensus.app/papers/details/05c05083c0555579b2312b490a8b5833/?utm_source=claude_desktop",
                    "authors": "Alexi Turcotte et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "How did the SQL tasks differ?": [
        {
            "area": "databases",
            "claimId": "databases-54",
            "claim": "SQL development tasks take significantly longer to complete and need significantly more code changes than tasks without SQL, across 20 Apache projects",
            "grade": "moderate",
            "boundary": "20 Apache projects; time-to-completion and code churn per task",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Studying the characteristics of SQL-related development tasks: An empirical study",
                    "url": "https://consensus.app/papers/details/45725edd5daf518cb99bd01576891b9f/?utm_source=claude_desktop",
                    "authors": "D. A. D. Costa et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How did the two kinds relate?": [
        {
            "area": "databases",
            "claimId": "databases-52",
            "claim": "SQL code smells are prevalent and persistent in data-intensive projects: across 150 projects they are introduced early, left unfixed, and associated with bugs more weakly than traditional smells",
            "grade": "moderate",
            "boundary": "150 open-source data-intensive projects [56]; a large collection of open-source queries for prevalence [59]. Weak association with bugs is a finding about correlation, not harmlessness",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "On the Prevalence, Impact, and Evolution of SQL Code Smells in Data-Intensive Systems",
                    "url": "https://consensus.app/papers/details/8bf189b2b1d258669071a5de951379cf/?utm_source=claude_desktop",
                    "authors": "B. Muse et al.",
                    "year": 2020
                },
                {
                    "n": 59,
                    "title": "SQLCheck: Automated Detection and Diagnosis of SQL Anti-Patterns",
                    "url": "https://consensus.app/papers/details/56c687cdb3245d60ac8060590b4f9b3c/?utm_source=claude_desktop",
                    "authors": "Visweswara Sai Prashanth Dintyala et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How did their evolution compare with server schemas?": [
        {
            "area": "databases",
            "claimId": "databases-34",
            "claim": "Schema change patterns and frequency in embedded databases differ from those in enterprise databases",
            "grade": "moderate",
            "boundary": "Four open-source programs with embedded schemas (Firefox, Monotone, BiblioteQ, Vienna), 18 cumulative years",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Schema evolution analysis for embedded databases",
                    "url": "https://consensus.app/papers/details/f9313458860354a2b0d367465e23fc81/?utm_source=claude_desktop",
                    "authors": "Shengfeng Wu et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "How do real applications mostly enforce integrity?": [
        {
            "area": "databases",
            "claimId": "databases-18",
            "claim": "Application-level (feral) invariants are 37 times more used than transactions in Rails applications; up to 87 percent of them by usage hold, and the rest can corrupt data under concurrent writes",
            "grade": "moderate",
            "boundary": "Open-source Ruby on Rails applications, 2015. The 37x is by usage count; the corruption share was measured experimentally on the invariants that lack database support",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Feral Concurrency Control: An Empirical Investigation of Modern Application Integrity",
                    "url": "https://consensus.app/papers/details/4dc6a5d7b2375037afafa2f12ac72fba/?utm_source=claude_desktop",
                    "authors": "Peter Bailis et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-82",
            "claim": "An application-level uniqueness or presence check is as safe as a database constraint",
            "grade": "folklore",
            "boundary": "The practice [20] measures as 37 times more common than transactions; a measured share of those checks corrupts data under concurrent writes",
            "role": "distractor",
            "sources": []
        }
    ],
    "How does data contention grow with lock requests?": [
        {
            "area": "databases",
            "claimId": "databases-118",
            "claim": "Data contention grows with the square of the number of lock requests a transaction makes, so transactions minimise their lock requests, and blocking on conflicts puts an upper bound on throughput",
            "grade": "moderate",
            "boundary": "A 1985 analytic model validated by simulation for transactions of up to twenty locks [126]. The rule of thumb survives; the constants do not",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Locking performance in centralized databases",
                    "url": "https://consensus.app/papers/details/fd3f648aaa91550e9c59e0d26d141fdb/?utm_source=claude_desktop",
                    "authors": "Y. Tay et al.",
                    "year": 1985
                }
            ]
        }
    ],
    "How does PostgreSQL's implementation differ?": [
        {
            "area": "databases",
            "claimId": "databases-88",
            "claim": "PostgreSQL's serializable isolation, built on serializable snapshot isolation, performs only slightly below snapshot isolation and significantly beats two-phase locking on read-intensive workloads",
            "grade": "moderate",
            "boundary": "PostgreSQL 9.1 on several benchmarks [88]; the algorithm's original implementation on a relational engine [89]. Read-intensive workloads show the largest advantage over two-phase locking",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Serializable Snapshot Isolation in PostgreSQL",
                    "url": "https://consensus.app/papers/details/ddcc144157f2502f870bc20ec31f0fd0/?utm_source=claude_desktop",
                    "authors": "Dan R. K. Ports et al.",
                    "year": 2012
                },
                {
                    "n": 89,
                    "title": "Serializable isolation for snapshot databases",
                    "url": "https://consensus.app/papers/details/992c6cb6360555b98667510cf98f61fa/?utm_source=claude_desktop",
                    "authors": "Michael J. Cahill et al.",
                    "year": 2009
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-80",
            "claim": "Serializable isolation is too slow to use in production",
            "grade": "folklore",
            "boundary": "The reason engines default to weaker levels. [27] measures serializable execution on a main-memory engine at very little cost over snapshot isolation, and [88] measures PostgreSQL's on disk only slightly below it",
            "role": "distractor",
            "sources": []
        }
    ],
    "How large a workload do most such bugs need?": [
        {
            "area": "databases",
            "claimId": "databases-40",
            "claim": "Most reported file-system crash-consistency bugs reproduce with three or fewer operations on a fresh file system, and all of them follow an fsync-related call",
            "grade": "moderate",
            "boundary": "Linux file-system bugs reported over five years to 2018, not database bugs",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Finding Crash-Consistency Bugs with Bounded Black-Box Crash Testing",
                    "url": "https://consensus.app/papers/details/776ebe234f8454a5b24cd2ab60462d77/?utm_source=claude_desktop",
                    "authors": "Jayashree Mohan et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How large was the median fix in twelve applications?": [
        {
            "area": "databases",
            "claimId": "databases-10",
            "claim": "Nine ORM performance anti-patterns account for more than 200 performance issues across twelve real applications, and fixing 64 of them gave a median 2x speedup with fewer than five lines changed in most cases",
            "grade": "moderate",
            "boundary": "Twelve open-source Ruby on Rails applications and their bug trackers. Speedups measured on the authors' fixes of 64 issues",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "How not to Structure Your Database-Backed Web Applications: A Study of Performance Bugs in the Wild",
                    "url": "https://consensus.app/papers/details/60c8bb92c8b459bba18234b0785d0c51/?utm_source=claude_desktop",
                    "authors": "Junwen Yang et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How large were fixes for such issues?": [
        {
            "area": "databases",
            "claimId": "databases-10",
            "claim": "Nine ORM performance anti-patterns account for more than 200 performance issues across twelve real applications, and fixing 64 of them gave a median 2x speedup with fewer than five lines changed in most cases",
            "grade": "moderate",
            "boundary": "Twelve open-source Ruby on Rails applications and their bug trackers. Speedups measured on the authors' fixes of 64 issues",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "How not to Structure Your Database-Backed Web Applications: A Study of Performance Bugs in the Wild",
                    "url": "https://consensus.app/papers/details/60c8bb92c8b459bba18234b0785d0c51/?utm_source=claude_desktop",
                    "authors": "Junwen Yang et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How long can data be inaccessible?": [
        {
            "area": "databases",
            "claimId": "databases-62",
            "claim": "Synchronising a schema change with concurrent queries can leave data inaccessible for minutes or hours under long-running queries, and versioning the metadata removes the synchronisation",
            "grade": "moderate",
            "boundary": "Azure SQL Database. The minutes-to-hours inaccessibility is the vendor's own account of the prior behaviour",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "MD-MVCC: Multi-version Concurrency Control for Schema Changes in Azure SQL Database",
                    "url": "https://consensus.app/papers/details/f41a395e1f4c5694842ec84ecd26c813/?utm_source=claude_desktop",
                    "authors": "Panagiotis Antonopoulos et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How long did synchronisation actually block data?": [
        {
            "area": "databases",
            "claimId": "databases-62",
            "claim": "Synchronising a schema change with concurrent queries can leave data inaccessible for minutes or hours under long-running queries, and versioning the metadata removes the synchronisation",
            "grade": "moderate",
            "boundary": "Azure SQL Database. The minutes-to-hours inaccessibility is the vendor's own account of the prior behaviour",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "MD-MVCC: Multi-version Concurrency Control for Schema Changes in Azure SQL Database",
                    "url": "https://consensus.app/papers/details/f41a395e1f4c5694842ec84ecd26c813/?utm_source=claude_desktop",
                    "authors": "Panagiotis Antonopoulos et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How many adjustments per transaction did 4,222 applications show?": [
        {
            "area": "databases",
            "claimId": "databases-116",
            "claim": "Across 4,222 open-source PHP applications that use SQL, 2,789 transactions were found and only 418 signs of an isolation adjustment, so most transactions run at engine defaults that expose them to anomalies",
            "grade": "moderate",
            "boundary": "A preliminary study reported as a poster, one citation [124]. The count is an indicator search over source code, not a runtime measurement",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Poster: The Risk of Insufficient Isolation of Database Transactions in Web Applications",
                    "url": "https://consensus.app/papers/details/ac7c990ef21d5b7095d8165d44a566ea/?utm_source=claude_desktop",
                    "authors": "Simon Koch et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many databases had any?": [
        {
            "area": "databases",
            "claimId": "databases-99",
            "claim": "Real PostgreSQL databases miss the declarative constraints their data needs: of four applications inspected through the system catalog, only one had any CHECK constraint, and all four were missing uniqueness, foreign key and not-null constraints",
            "grade": "moderate",
            "boundary": "Four programs, three open source, on PostgreSQL, detected by catalog queries [101]. Consistent with [31] and [46] on foreign keys",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "The Usage of Declarative Integrity Constraints in the SQL Databases of Some Existing Software",
                    "url": "https://consensus.app/papers/details/aca5a72237005baba225e790eab083ab/?utm_source=claude_desktop",
                    "authors": "Erki Eessaar",
                    "year": 2021
                }
            ]
        }
    ],
    "How many industrial scenarios ran without downtime?": [
        {
            "area": "databases",
            "claimId": "databases-59",
            "claim": "A schema change that needs a full table lock can be run with zero downtime by keeping both schema versions live and migrating the data underneath, at acceptable overhead, across 95 industrial evolution scenarios",
            "grade": "moderate",
            "boundary": "19 synthetic and 95 industrial evolution scenarios on the QuantumDB prototype, 2017 [65]; the shortcomings of earlier tools, avoidable downtime and no foreign key support, are in the workshop version [140]",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Zero-Downtime SQL Database Schema Evolution for Continuous Deployment",
                    "url": "https://consensus.app/papers/details/7507d48ed2b456b3b9a213c3a925a3e3/?utm_source=claude_desktop",
                    "authors": "M. D. Jong et al.",
                    "year": 2017
                },
                {
                    "n": 140,
                    "title": "Continuous Deployment and Schema Evolution in SQL Databases",
                    "url": "https://consensus.app/papers/details/92b7c8bc3e3e5819a78f5444e6ab09fb/?utm_source=claude_desktop",
                    "authors": "M. D. Jong et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How many isolation adjustments appeared per transaction?": [
        {
            "area": "databases",
            "claimId": "databases-116",
            "claim": "Across 4,222 open-source PHP applications that use SQL, 2,789 transactions were found and only 418 signs of an isolation adjustment, so most transactions run at engine defaults that expose them to anomalies",
            "grade": "moderate",
            "boundary": "A preliminary study reported as a poster, one citation [124]. The count is an indicator search over source code, not a runtime measurement",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Poster: The Risk of Insufficient Isolation of Database Transactions in Web Applications",
                    "url": "https://consensus.app/papers/details/ac7c990ef21d5b7095d8165d44a566ea/?utm_source=claude_desktop",
                    "authors": "Simon Koch et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How many knobs carried most of the gain?": [
        {
            "area": "databases",
            "claimId": "databases-126",
            "claim": "Tuning five knobs reaches 99 percent of the performance the best configuration of many knobs reaches, on Cassandra under YCSB and again on PostgreSQL",
            "grade": "moderate",
            "boundary": "YCSB workload A on Cassandra, then other workloads and PostgreSQL [132]. Which five differs by workload",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Too Many Knobs to Tune? Towards Faster Database Tuning by Pre-selecting Important Knobs",
                    "url": "https://consensus.app/papers/details/744bbaee130a5320a1401ae47163882c/?utm_source=claude_desktop",
                    "authors": "Konstantinos Kanellis et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "How many lines did most fixes take in twelve applications?": [
        {
            "area": "databases",
            "claimId": "databases-10",
            "claim": "Nine ORM performance anti-patterns account for more than 200 performance issues across twelve real applications, and fixing 64 of them gave a median 2x speedup with fewer than five lines changed in most cases",
            "grade": "moderate",
            "boundary": "Twelve open-source Ruby on Rails applications and their bug trackers. Speedups measured on the authors' fixes of 64 issues",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "How not to Structure Your Database-Backed Web Applications: A Study of Performance Bugs in the Wild",
                    "url": "https://consensus.app/papers/details/60c8bb92c8b459bba18234b0785d0c51/?utm_source=claude_desktop",
                    "authors": "Junwen Yang et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How many missing constraints did it find?": [
        {
            "area": "databases",
            "claimId": "databases-100",
            "claim": "Web applications miss integrity constraints and add them as afterthoughts after production incidents such as a crashed order page or corrupted inventory; a tool inferring constraints from application code found 210 missing across eight deployed applications, with 75 of 92 reported ones confirmed",
            "grade": "strong",
            "boundary": "Eight widely deployed open-source e-commerce and communication applications plus one commercial company with millions of users [102]; the same absence measured independently in [101], [31] and [46]",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Protecting Data Integrity of Web Applications with Database Constraints Inferred from Application Code",
                    "url": "https://consensus.app/papers/details/b35b612e48475530af02a63f5f97d4fb/?utm_source=claude_desktop",
                    "authors": "Haochen Huang et al.",
                    "year": 2023
                },
                {
                    "n": 101,
                    "title": "The Usage of Declarative Integrity Constraints in the SQL Databases of Some Existing Software",
                    "url": "https://consensus.app/papers/details/aca5a72237005baba225e790eab083ab/?utm_source=claude_desktop",
                    "authors": "Erki Eessaar",
                    "year": 2021
                }
            ]
        }
    ],
    "How many new bugs did fault injection find beyond reports?": [
        {
            "area": "databases",
            "claimId": "databases-39",
            "claim": "Injecting lost and torn writes reproduces known durability bugs and finds new ones in PostgreSQL, etcd, ZooKeeper, Redis and LevelDB",
            "grade": "moderate",
            "boundary": "Seven systems under lost and torn write injection on a simulated POSIX file system",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "When Amnesia Strikes: Understanding and Reproducing Data Loss Bugs with Fault Injection",
                    "url": "https://consensus.app/papers/details/0e99ed0d1a8353ebb52415d2bb1d4fb9/?utm_source=claude_desktop",
                    "authors": "Maria Ramos et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How many of 195 projects co-evolved in sync?": [
        {
            "area": "databases",
            "claimId": "databases-28",
            "claim": "Only a small number of 195 open-source projects evolve their schema and their code in sync; schema change comes early in a project's life and slows sharply after five years",
            "grade": "moderate",
            "boundary": "195 open-source projects with schema histories on GitHub; synchronicity defined with a bounded lag",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Joint Source and Schema Evolution: Insights from a Study of 195 FOSS Projects",
                    "url": "https://consensus.app/papers/details/5f7a477a9ad2510aa1a3cfb551e2d42e/?utm_source=claude_desktop",
                    "authors": "Panos Vassiliadis et al.",
                    "year": 2023
                },
                {
                    "n": 33,
                    "title": "Profiles of Schema Evolution in Free Open Source Software Projects",
                    "url": "https://consensus.app/papers/details/a49051a189f9517d95387d842eeab652/?utm_source=claude_desktop",
                    "authors": "Panos Vassiliadis",
                    "year": 2021
                }
            ]
        }
    ],
    "How many of 195 projects moved in sync?": [
        {
            "area": "databases",
            "claimId": "databases-32",
            "claim": "Blocking schema-change operations were very common across 1,499 changes over six years in one industrial system, and not all of them caused observable downtime",
            "grade": "moderate",
            "boundary": "One Brazilian industrial system, 1,499 atomic changes over six years, zero citations. Whether a blocking operation caused downtime was inferred, not measured directly",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Assessing the Occurrence of Blocking Operations in Database Schema Evolution: A Case Study",
                    "url": "https://consensus.app/papers/details/cc1224dc92495a57bdcaa54649ef398f/?utm_source=claude_desktop",
                    "authors": "W. Lawrence et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-83",
            "claim": "A schema change is a one-line ALTER TABLE that is safe to run at any time",
            "grade": "folklore",
            "boundary": "[36] found blocking operations very common over six years of one system's changes, and [68] records synchronisation leaving data inaccessible for minutes or hours",
            "role": "distractor",
            "sources": []
        }
    ],
    "How many of 195 projects showed that?": [
        {
            "area": "databases",
            "claimId": "databases-28",
            "claim": "Only a small number of 195 open-source projects evolve their schema and their code in sync; schema change comes early in a project's life and slows sharply after five years",
            "grade": "moderate",
            "boundary": "195 open-source projects with schema histories on GitHub; synchronicity defined with a bounded lag",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Joint Source and Schema Evolution: Insights from a Study of 195 FOSS Projects",
                    "url": "https://consensus.app/papers/details/5f7a477a9ad2510aa1a3cfb551e2d42e/?utm_source=claude_desktop",
                    "authors": "Panos Vassiliadis et al.",
                    "year": 2023
                },
                {
                    "n": 33,
                    "title": "Profiles of Schema Evolution in Free Open Source Software Projects",
                    "url": "https://consensus.app/papers/details/a49051a189f9517d95387d842eeab652/?utm_source=claude_desktop",
                    "authors": "Panos Vassiliadis",
                    "year": 2021
                }
            ]
        }
    ],
    "How many operations did most reported bugs need?": [
        {
            "area": "databases",
            "claimId": "databases-40",
            "claim": "Most reported file-system crash-consistency bugs reproduce with three or fewer operations on a fresh file system, and all of them follow an fsync-related call",
            "grade": "moderate",
            "boundary": "Linux file-system bugs reported over five years to 2018, not database bugs",
            "role": "key",
            "sources": [
                {
                    "n": 44,
                    "title": "Finding Crash-Consistency Bugs with Bounded Black-Box Crash Testing",
                    "url": "https://consensus.app/papers/details/776ebe234f8454a5b24cd2ab60462d77/?utm_source=claude_desktop",
                    "authors": "Jayashree Mohan et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "How many rows with no email can exist?": [
        {
            "area": "databases",
            "claimId": "databases-102",
            "claim": "A UNIQUE constraint over nullable columns guarantees uniqueness only for rows with no null in those columns, so it is a possible key and not a certain one, and certain keys with nulls do occur in real databases",
            "grade": "moderate",
            "boundary": "A semantic result about the SQL standard with experiments on real-world tables [105]",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Possible and Certain SQL Key",
                    "url": "https://consensus.app/papers/details/7a23a9a0e5695f0985e5b25dda86f880/?utm_source=claude_desktop",
                    "authors": "Henning Köhler et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "How many tables declare one?": [
        {
            "area": "databases",
            "claimId": "databases-50",
            "claim": "Across 221,171 real schemas on GitHub, 1.7 million tables carry about 700 thousand foreign key relationships, so most tables declare none",
            "grade": "moderate",
            "boundary": "221,171 schemas from SQL files on GitHub. A count of declared relationships, not of intended ones",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "SchemaPile: A Large Collection of Relational Database Schemas",
                    "url": "https://consensus.app/papers/details/ca686c77641f55629fee63d7eeb8f7bf/?utm_source=claude_desktop",
                    "authors": "Till Döhmen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "How much did learned tuning improve it?": [
        {
            "area": "databases",
            "claimId": "databases-127",
            "claim": "Machine-learned configuration tuning improved an enterprise Oracle installation by 45 percent over its enterprise-grade configuration on a real workload trace, and earlier evaluations on synthetic workloads overstated the room to tune",
            "grade": "moderate",
            "boundary": "One enterprise database application on Oracle through the OtterTune service, three algorithms [133]",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "An Inquiry into Machine Learning-based Automatic Configuration Tuning Services on Real-World Database Management Systems",
                    "url": "https://consensus.app/papers/details/66e9f28fb339569aa93adfd0cae0568a/?utm_source=claude_desktop",
                    "authors": "Dongsheng Yang et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How much did machine tuning improve it?": [
        {
            "area": "databases",
            "claimId": "databases-127",
            "claim": "Machine-learned configuration tuning improved an enterprise Oracle installation by 45 percent over its enterprise-grade configuration on a real workload trace, and earlier evaluations on synthetic workloads overstated the room to tune",
            "grade": "moderate",
            "boundary": "One enterprise database application on Oracle through the OtterTune service, three algorithms [133]",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "An Inquiry into Machine Learning-based Automatic Configuration Tuning Services on Real-World Database Management Systems",
                    "url": "https://consensus.app/papers/details/66e9f28fb339569aa93adfd0cae0568a/?utm_source=claude_desktop",
                    "authors": "Dongsheng Yang et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "How much did tuners gain over defaults?": [
        {
            "area": "databases",
            "claimId": "databases-128",
            "claim": "Engine defaults leave large performance unclaimed: automated tuners reached 40 to 44 percent over default MySQL and PostgreSQL configurations on benchmark workloads, and 30 percent over the best prior tuner",
            "grade": "moderate",
            "boundary": "TPC-C and TPC-H on PostgreSQL and MySQL [134][135]. Benchmarks, and the gains are against defaults tuned for compatibility",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "GPTuner: A Manual-Reading Database Tuning System via GPT-Guided Bayesian Optimization",
                    "url": "https://consensus.app/papers/details/9112f77e13e55c0ab05375f437ae8c73/?utm_source=claude_desktop",
                    "authors": "Jiale Lao et al.",
                    "year": 2023
                },
                {
                    "n": 135,
                    "title": "DemoTuner: Automatic Performance Tuning for Database Management Systems Based on Demonstration Reinforcement Learning",
                    "url": "https://consensus.app/papers/details/3252c50ba0c0540d854aeeb11b8c798e/?utm_source=claude_desktop",
                    "authors": "Hui Dou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much do cardinality estimates matter there?": [
        {
            "area": "databases",
            "claimId": "databases-04",
            "claim": "Without indexes, cardinality estimates have marginal impact on plan quality; with indexes, a wrong estimate picks the wrong physical operator even when the join order is right",
            "grade": "moderate",
            "boundary": "One study on JOB, arXiv with three citations. Non-indexed against indexed settings, and highly parallel main-memory engines where estimates matter less. Treat as one measurement",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Analyzing Query Optimizer Performance in the Presence and Absence of Cardinality Estimates",
                    "url": "https://consensus.app/papers/details/a5466fea328f53dfb1726810e76535b2/?utm_source=claude_desktop",
                    "authors": "Asoke Datta et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "How much index space could dropping unused ones reclaim?": [
        {
            "area": "databases",
            "claimId": "databases-55",
            "claim": "Continuous automatic index management on customer workloads found a 15 percent performance gain and a 60 percent space reclamation potential from dropping unused indexes",
            "grade": "moderate",
            "boundary": "Oracle 19c and Autonomous Database, on customer and public workloads. The 60 percent is potential, not realised",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Automatic Indexing in Oracle",
                    "url": "https://consensus.app/papers/details/4dd1e9ed80cd537fb354eeff2440a2e4/?utm_source=claude_desktop",
                    "authors": "Sunil Chakkappen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "How much more used were such checks than transactions?": [
        {
            "area": "databases",
            "claimId": "databases-18",
            "claim": "Application-level (feral) invariants are 37 times more used than transactions in Rails applications; up to 87 percent of them by usage hold, and the rest can corrupt data under concurrent writes",
            "grade": "moderate",
            "boundary": "Open-source Ruby on Rails applications, 2015. The 37x is by usage count; the corruption share was measured experimentally on the invariants that lack database support",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Feral Concurrency Control: An Empirical Investigation of Modern Application Integrity",
                    "url": "https://consensus.app/papers/details/4dc6a5d7b2375037afafa2f12ac72fba/?utm_source=claude_desktop",
                    "authors": "Peter Bailis et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-82",
            "claim": "An application-level uniqueness or presence check is as safe as a database constraint",
            "grade": "folklore",
            "boundary": "The practice [20] measures as 37 times more common than transactions; a measured share of those checks corrupts data under concurrent writes",
            "role": "distractor",
            "sources": []
        }
    ],
    "How much page response time did the fixes recover?": [
        {
            "area": "databases",
            "claimId": "databases-12",
            "claim": "Fixing database-access inefficiencies in ORM applications reduces query time by up to 91 percent and page response time by up to 98 percent",
            "grade": "strong",
            "boundary": "27 Rails applications [12], two open-source and one industrial system on Hibernate [15], twelve Rails applications [11]. The percentages are best cases on fixed issues",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "How not to Structure Your Database-Backed Web Applications: A Study of Performance Bugs in the Wild",
                    "url": "https://consensus.app/papers/details/60c8bb92c8b459bba18234b0785d0c51/?utm_source=claude_desktop",
                    "authors": "Junwen Yang et al.",
                    "year": 2018
                },
                {
                    "n": 12,
                    "title": "Understanding Database Performance Inefficiencies in Real-world Web Applications",
                    "url": "https://consensus.app/papers/details/e7902119412f5e1694c97f43805f8f32/?utm_source=claude_desktop",
                    "authors": "Cong Yan et al.",
                    "year": 2017
                },
                {
                    "n": 15,
                    "title": "Detecting performance anti-patterns for applications developed using object-relational mapping",
                    "url": "https://consensus.app/papers/details/134f6bdef7d15e2f9940c470a84e8319/?utm_source=claude_desktop",
                    "authors": "T. Chen et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "How much worse can the chosen plan be?": [
        {
            "area": "databases",
            "claimId": "databases-05",
            "claim": "If estimation error is bounded by a factor q, the chosen plan costs at most q to the fourth power more than the optimal plan",
            "grade": "moderate",
            "boundary": "A proven bound on plan cost, not a measurement of typical plans; the q-error must be bounded for it to apply",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Preventing Bad Plans by Bounding the Impact of Cardinality Estimation Errors",
                    "url": "https://consensus.app/papers/details/722b4f8d62515580bfe96188e8e4b2a9/?utm_source=claude_desktop",
                    "authors": "G. Moerkotte et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "How often did ten open-source applications use them?": [
        {
            "area": "databases",
            "claimId": "databases-29",
            "claim": "Referential integrity constraints and stored procedures are rarely used in the open-source database applications studied",
            "grade": "moderate",
            "boundary": "The same ten open-source applications as [31]; [46] finds the same scarcity in six schema histories. Open source, not industry",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "An empirical analysis of the co-evolution of schema and code in database applications",
                    "url": "https://consensus.app/papers/details/41e28df521265f198216524b399afc00/?utm_source=claude_desktop",
                    "authors": "Dong Qiu et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "How often were they used?": [
        {
            "area": "databases",
            "claimId": "databases-29",
            "claim": "Referential integrity constraints and stored procedures are rarely used in the open-source database applications studied",
            "grade": "moderate",
            "boundary": "The same ten open-source applications as [31]; [46] finds the same scarcity in six schema histories. Open source, not industry",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "An empirical analysis of the co-evolution of schema and code in database applications",
                    "url": "https://consensus.app/papers/details/41e28df521265f198216524b399afc00/?utm_source=claude_desktop",
                    "authors": "Dong Qiu et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "How reliable were such inferences in the study?": [
        {
            "area": "databases",
            "claimId": "databases-100",
            "claim": "Web applications miss integrity constraints and add them as afterthoughts after production incidents such as a crashed order page or corrupted inventory; a tool inferring constraints from application code found 210 missing across eight deployed applications, with 75 of 92 reported ones confirmed",
            "grade": "strong",
            "boundary": "Eight widely deployed open-source e-commerce and communication applications plus one commercial company with millions of users [102]; the same absence measured independently in [101], [31] and [46]",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Protecting Data Integrity of Web Applications with Database Constraints Inferred from Application Code",
                    "url": "https://consensus.app/papers/details/b35b612e48475530af02a63f5f97d4fb/?utm_source=claude_desktop",
                    "authors": "Haochen Huang et al.",
                    "year": 2023
                },
                {
                    "n": 101,
                    "title": "The Usage of Declarative Integrity Constraints in the SQL Databases of Some Existing Software",
                    "url": "https://consensus.app/papers/details/aca5a72237005baba225e790eab083ab/?utm_source=claude_desktop",
                    "authors": "Erki Eessaar",
                    "year": 2021
                }
            ]
        }
    ],
    "How typical is this?": [
        {
            "area": "databases",
            "claimId": "databases-99",
            "claim": "Real PostgreSQL databases miss the declarative constraints their data needs: of four applications inspected through the system catalog, only one had any CHECK constraint, and all four were missing uniqueness, foreign key and not-null constraints",
            "grade": "moderate",
            "boundary": "Four programs, three open source, on PostgreSQL, detected by catalog queries [101]. Consistent with [31] and [46] on foreign keys",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "The Usage of Declarative Integrity Constraints in the SQL Databases of Some Existing Software",
                    "url": "https://consensus.app/papers/details/aca5a72237005baba225e790eab083ab/?utm_source=claude_desktop",
                    "authors": "Erki Eessaar",
                    "year": 2021
                }
            ]
        }
    ],
    "How were most such comparisons run?": [
        {
            "area": "databases",
            "claimId": "databases-67",
            "claim": "Published engine benchmarks are usually run in ways that do not reflect real use and are reported in too little detail to replicate, and small changes to settings reverse their conclusions",
            "grade": "strong",
            "boundary": "A systematic review of DBMS performance comparisons [76]; a study of common benchmarking pitfalls with mock benchmarks [75]; eleven works reproduced under TPC-C and YCSB with settings varied [77]",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Fair Benchmarking Considered Difficult: Common Pitfalls In Database Performance Testing",
                    "url": "https://consensus.app/papers/details/4f1b6f16566159a7b7eaa1580de7b117/?utm_source=claude_desktop",
                    "authors": "Mark Raasveldt et al.",
                    "year": 2018
                },
                {
                    "n": 76,
                    "title": "Database management system performance comparisons: A systematic literature review",
                    "url": "https://consensus.app/papers/details/e51f6332554759e38eb95104dc114ec5/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus",
                    "year": 2023
                },
                {
                    "n": 77,
                    "title": "A Study of Database Performance Sensitivity to Experiment Settings",
                    "url": "https://consensus.app/papers/details/0fbfc4d8a55e50a0aa402dea4438a052/?utm_source=claude_desktop",
                    "authors": "Yang Wang et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-85",
            "claim": "A published benchmark comparing engines tells you which engine is faster for your workload",
            "grade": "folklore",
            "boundary": "[76] finds the comparisons run in ways that do not reflect real use, and [77] finds their conclusions reverse under different settings",
            "role": "distractor",
            "sources": []
        }
    ],
    "How were the changes distributed?": [
        {
            "area": "databases",
            "claimId": "databases-27",
            "claim": "Schemas evolve frequently through an application's life, schema changes induce significant code changes, and 80 percent of the changes fall on 20 to 30 percent of the tables while about 40 percent of tables never change",
            "grade": "moderate",
            "boundary": "Ten large open-source database applications, 160K revisions, 2013",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "An empirical analysis of the co-evolution of schema and code in database applications",
                    "url": "https://consensus.app/papers/details/41e28df521265f198216524b399afc00/?utm_source=claude_desktop",
                    "authors": "Dong Qiu et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Of 91 such cases studied, how many were wrong?": [
        {
            "area": "databases",
            "claimId": "databases-113",
            "claim": "Every one of eight popular web applications coordinates some database operations in application code rather than in database transactions, up to sixteen times each; 71 of 91 such ad hoc transactions are critical and 53 have correctness issues, 33 confirmed by developers",
            "grade": "moderate",
            "boundary": "Eight popular open-source web applications [120], with the journal version [121] the same study. One research group",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Ad Hoc Transactions in Web Applications: The Good, the Bad, and the Ugly",
                    "url": "https://consensus.app/papers/details/34c1a4e6db1959069a56fbf2f2e66304/?utm_source=claude_desktop",
                    "authors": "Chuzhe Tang et al.",
                    "year": 2022
                },
                {
                    "n": 121,
                    "title": "Ad Hoc Transactions through the Looking Glass: An Empirical Study of Application-Level Transactions in Web Applications",
                    "url": "https://consensus.app/papers/details/e25d30844f4e5372ba20c1bdfe0b0af7/?utm_source=claude_desktop",
                    "authors": "Zhaoguo Wang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "On what dimensions did eight algorithms actually differ?": [
        {
            "area": "databases",
            "claimId": "databases-56",
            "claim": "Index selection algorithms differ widely in solution quality and runtime, and none dominates across the Join Order, TPC-H and TPC-DS benchmarks",
            "grade": "moderate",
            "boundary": "Eight algorithms on JOB, TPC-H and TPC-DS, analytical workloads",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Magic mirror in my hand, which is the best in the land?",
                    "url": "https://consensus.app/papers/details/9b89e5945e67561fa4d43e9137eee049/?utm_source=claude_desktop",
                    "authors": "Jan Kossmann et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "On which condition did testing find that guarantee resting?": [
        {
            "area": "databases",
            "claimId": "databases-35",
            "claim": "No widely used storage engine handles a failed fsync sufficiently: PostgreSQL, LMDB, LevelDB, SQLite and Redis can all lose or corrupt data, because the file system marks the pages clean",
            "grade": "moderate",
            "boundary": "ext4, XFS and Btrfs on Linux, and the engine versions current in 2020. Engines have since changed their fsync handling in response",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Can Applications Recover from fsync Failures?",
                    "url": "https://consensus.app/papers/details/d688672f86f256b78b1d4d411d0e0114/?utm_source=claude_desktop",
                    "authors": "Anthony Rebello et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-81",
            "claim": "A write that has returned from fsync is durable",
            "grade": "folklore",
            "boundary": "The contract every engine relies on. [39] finds no engine handles a failed fsync sufficiently, and [40] induced data loss in all eight engines tested under power faults",
            "role": "distractor",
            "sources": []
        }
    ],
    "Under concurrent signups, what can happen?": [
        {
            "area": "databases",
            "claimId": "databases-18",
            "claim": "Application-level (feral) invariants are 37 times more used than transactions in Rails applications; up to 87 percent of them by usage hold, and the rest can corrupt data under concurrent writes",
            "grade": "moderate",
            "boundary": "Open-source Ruby on Rails applications, 2015. The 37x is by usage count; the corruption share was measured experimentally on the invariants that lack database support",
            "role": "key",
            "sources": [
                {
                    "n": 20,
                    "title": "Feral Concurrency Control: An Empirical Investigation of Modern Application Integrity",
                    "url": "https://consensus.app/papers/details/4dc6a5d7b2375037afafa2f12ac72fba/?utm_source=claude_desktop",
                    "authors": "Peter Bailis et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-82",
            "claim": "An application-level uniqueness or presence check is as safe as a database constraint",
            "grade": "folklore",
            "boundary": "The practice [20] measures as 37 times more common than transactions; a measured share of those checks corrupts data under concurrent writes",
            "role": "distractor",
            "sources": []
        }
    ],
    "What analysis precision did that require?": [
        {
            "area": "databases",
            "claimId": "databases-121",
            "claim": "Static dataflow analysis can predict which application code a schema change affects with no false negatives and few false positives, in under two minutes over 62 versions of a commercial system with up to 101 tables and 568 stored procedures, but only with context-sensitive analysis",
            "grade": "moderate",
            "boundary": "One commercial content management system, 70 to 127 thousand lines, 2008 [129]",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Impact analysis of database schema changes",
                    "url": "https://consensus.app/papers/details/7b5abc98a7db5d60881c471851ec9c1b/?utm_source=claude_desktop",
                    "authors": "Andy Maule et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What can common changes do in that window?": [
        {
            "area": "databases",
            "claimId": "databases-60",
            "claim": "Many common schema changes cause anomalies and corruption in a distributed store unless they are replaced by a sequence of changes in which every server is at most one schema version behind",
            "grade": "moderate",
            "boundary": "F1, a globally distributed store with stateless servers and no global membership. The one-version-behind rule is that system's protocol",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Online, Asynchronous Schema Change in F1",
                    "url": "https://consensus.app/papers/details/50f8df5fb7965381ae918bc805c59b90/?utm_source=claude_desktop",
                    "authors": "I. Rae et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What can happen to such a schema?": [
        {
            "area": "databases",
            "claimId": "databases-47",
            "claim": "Classical normalisation theory assumes no duplicates and no nulls, so it does not fit real SQL data, and some SQL schemas cannot be brought into Boyce-Codd normal form",
            "grade": "moderate",
            "boundary": "A theoretical result about SQL semantics with duplicates and nulls, with experiments on real datasets",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "SQL Schema Design: Foundations, Normal Forms, and Normalization",
                    "url": "https://consensus.app/papers/details/89d8ae4aa2075a11a53eb45b87d92926/?utm_source=claude_desktop",
                    "authors": "Henning Köhler et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What can that measurement hide?": [
        {
            "area": "databases",
            "claimId": "databases-70",
            "claim": "Java-based benchmark harnesses distort tail-latency observations, and the usual focus on throughput hides it",
            "grade": "moderate",
            "boundary": "Java-based benchmarking harnesses; a demonstration rather than a survey",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Tell-Tale Tail Latencies: Pitfalls and Perils in Database Benchmarking",
                    "url": "https://consensus.app/papers/details/fcc74cc38d5152679065bdf98678380c/?utm_source=claude_desktop",
                    "authors": "Michael Fruth et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What can that technique cost?": [
        {
            "area": "databases",
            "claimId": "databases-89",
            "claim": "Making an application serializable on a snapshot-isolation engine by adding conflicts costs from a few percent to 60 percent of throughput, depending on which conflicts are introduced and how much contention there is",
            "grade": "moderate",
            "boundary": "One open-source and one commercial engine, 2008, with application-level modifications rather than an engine change. The 60 percent is under high contention",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "The Cost of Serializability on Platforms That Use Snapshot Isolation",
                    "url": "https://consensus.app/papers/details/418b5b8fe3ca57039347831be6aa5586/?utm_source=claude_desktop",
                    "authors": "M. Alomari et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What can this separate evolution cause?": [
        {
            "area": "databases",
            "claimId": "databases-30",
            "claim": "Evolving an application separately from its database or its storage format causes data loss, program failure or degraded performance",
            "grade": "moderate",
            "boundary": "Two open-source applications and three database file formats, 2009",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Collateral evolution of applications and databases",
                    "url": "https://consensus.app/papers/details/7585395fb9c25dcc89c95bc4beb135b6/?utm_source=claude_desktop",
                    "authors": "Dien-Yen Lin et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What can two concurrent redemptions do?": [
        {
            "area": "databases",
            "claimId": "databases-114",
            "claim": "Weak isolation and misused transactions in web applications are exploitable through their public APIs: 22 verified attacks across twelve e-commerce applications deployed on over two million sites corrupt inventory, over-spend gift cards and steal stock, and one such attack bankrupted a Bitcoin exchange",
            "grade": "moderate",
            "boundary": "Twelve self-hosted e-commerce applications in four languages, analysed from dynamic traces [122]. The exchange case is reported, not reproduced",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "ACIDRain: Concurrency-Related Attacks on Database-Backed Web Applications",
                    "url": "https://consensus.app/papers/details/5bb7347fee975e80ba61fe7dc3a3aaf2/?utm_source=claude_desktop",
                    "authors": "Todd Warszawski et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-120",
            "claim": "Wrapping related operations in a transaction protects them from race conditions",
            "grade": "folklore",
            "boundary": "The commonly accepted remedy. [124] finds engine defaults leave transactions exposed to anomalies and adjustments rare, and [122] exploits exactly that through public APIs in twelve deployed applications",
            "role": "distractor",
            "sources": []
        }
    ],
    "What causes these write stalls?": [
        {
            "area": "databases",
            "claimId": "databases-66",
            "claim": "LSM-based engines suffer write stalls and large performance variance from the mismatch between fast in-memory writes and slow background I/O",
            "grade": "moderate",
            "boundary": "Apache AsterixDB with a two-phase experimental method; various LSM designs and merge schedulers",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "On Performance Stability in LSM-based Storage Systems",
                    "url": "https://consensus.app/papers/details/4bf9ebd4b5c15fca9e68bcd3d42051ff/?utm_source=claude_desktop",
                    "authors": "Chen Luo et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What correlated with more suboptimal plans?": [
        {
            "area": "databases",
            "claimId": "databases-69",
            "claim": "The prevalence of empirically suboptimal plans correlates with the number of operators an engine supports, across four engines and over a million executions",
            "grade": "moderate",
            "boundary": "Four engines, thousands of queries and over a million executions; a correlational and structural-equation model, not an experiment on operator count",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Identifying the Root Causes of DBMS Suboptimality",
                    "url": "https://consensus.app/papers/details/d81d280aa8e05d9099a774fb815fc973/?utm_source=claude_desktop",
                    "authors": "Sabah Currim et al.",
                    "year": 2024
                },
                {
                    "n": 80,
                    "title": "Have query optimizers hit the wall?",
                    "url": "https://consensus.app/papers/details/90931134987558ca8a3c7006970306f5/?utm_source=claude_desktop",
                    "authors": "R. Snodgrass et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What cost did index-only-add tools fail to estimate?": [
        {
            "area": "databases",
            "claimId": "databases-57",
            "claim": "An index costs 5 to 15 percent additional storage and imposes maintenance work on every change to the indexed table, which is why index tuning has to estimate maintenance cost for write-heavy workloads",
            "grade": "moderate",
            "boundary": "[63] states the storage overhead as background from prior work; [62] measures maintenance cost on openGauss for high-write ratios",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "AutoIndex: An Incremental Index Management System for Dynamic Workloads",
                    "url": "https://consensus.app/papers/details/3268b1b686de55abb6012cb1944e3ab7/?utm_source=claude_desktop",
                    "authors": "Xuanhe Zhou et al.",
                    "year": 2022
                },
                {
                    "n": 63,
                    "title": "Two Birds, One Stone: A Fast, yet Lightweight, Indexing Scheme for Modern Database Systems",
                    "url": "https://consensus.app/papers/details/b59b074239b158258a8cc5dbdcd6ea59/?utm_source=claude_desktop",
                    "authors": "Jia Yu et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What cut those modifications in one project?": [
        {
            "area": "databases",
            "claimId": "databases-125",
            "claim": "Queries written without a FROM clause and resolved against the current schema at runtime cut the code modifications a structural schema change requires, with a success rate above 95 percent in supervised configurations",
            "grade": "moderate",
            "boundary": "One popular open-source project with many structural schema changes, one research prototype [141]",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "LESSQL: Dealing with Database Schema Changes in Continuous Deployment",
                    "url": "https://consensus.app/papers/details/bcc84f9ed6f552f19f5532365a43b583/?utm_source=claude_desktop",
                    "authors": "Ariel Afonso et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What decided each anti-pattern's performance impact?": [
        {
            "area": "databases",
            "claimId": "databases-13",
            "claim": "The performance impact of an ORM anti-pattern depends on the workload and the database settings, and some anti-patterns are specific to one framework or language",
            "grade": "moderate",
            "boundary": "One industrial Laravel (PHP) application and one open-source one; 17 anti-patterns from prior work re-tested",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "An Industrial Experience Report on Performance-Aware Refactoring on a Database-Centric Web Application",
                    "url": "https://consensus.app/papers/details/daa3b5b9f61e5769ae61ce38c01bae41/?utm_source=claude_desktop",
                    "authors": "Z. Jiang et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What decided the saving in the industrial study?": [
        {
            "area": "databases",
            "claimId": "databases-13",
            "claim": "The performance impact of an ORM anti-pattern depends on the workload and the database settings, and some anti-patterns are specific to one framework or language",
            "grade": "moderate",
            "boundary": "One industrial Laravel (PHP) application and one open-source one; 17 anti-patterns from prior work re-tested",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "An Industrial Experience Report on Performance-Aware Refactoring on a Database-Centric Web Application",
                    "url": "https://consensus.app/papers/details/daa3b5b9f61e5769ae61ce38c01bae41/?utm_source=claude_desktop",
                    "authors": "Z. Jiang et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What decided where in the measured range it fell?": [
        {
            "area": "databases",
            "claimId": "databases-89",
            "claim": "Making an application serializable on a snapshot-isolation engine by adding conflicts costs from a few percent to 60 percent of throughput, depending on which conflicts are introduced and how much contention there is",
            "grade": "moderate",
            "boundary": "One open-source and one commercial engine, 2008, with application-level modifications rather than an engine change. The 60 percent is under high contention",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "The Cost of Serializability on Platforms That Use Snapshot Isolation",
                    "url": "https://consensus.app/papers/details/418b5b8fe3ca57039347831be6aa5586/?utm_source=claude_desktop",
                    "authors": "M. Alomari et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What defeats every industrial estimator here?": [
        {
            "area": "databases",
            "claimId": "databases-02",
            "claim": "Every industrial cardinality estimator routinely produces large errors on join-crossing correlated predicates; table sampling solves the single-table case only",
            "grade": "moderate",
            "boundary": "Industrial estimators as of 2015 to 2017, on join-crossing correlated predicates. Sampling fixes single-table selectivity only [2]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did 103 crash-recovery bugs show about that code?": [
        {
            "area": "databases",
            "claimId": "databases-41",
            "claim": "Crash recovery mechanisms such as write-ahead logging are themselves a source of bugs: 103 crash-recovery bugs across four distributed stores",
            "grade": "moderate",
            "boundary": "ZooKeeper, Hadoop MapReduce, Cassandra and HBase: distributed stores. A single-node engine is a different setting, and the claim is kept for the mechanism and not the count",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "An empirical study on crash recovery bugs in large-scale distributed systems",
                    "url": "https://consensus.app/papers/details/ea8fd288c1e7519d931cfaee59b4a272/?utm_source=claude_desktop",
                    "authors": "Yu Gao et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did 140 real transaction bugs show?": [
        {
            "area": "databases",
            "claimId": "databases-25",
            "claim": "Faulty transaction processing in production engines produces incorrect database states: 140 bugs across six engines, and a serial-schedule oracle found 22 new violations in their latest versions",
            "grade": "moderate",
            "boundary": "MySQL, PostgreSQL, SQLite, MariaDB, CockroachDB and TiDB [28]; the same six under generated schedules [29]. About engine bugs, not about isolation levels",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Understanding Transaction Bugs in Database Systems",
                    "url": "https://consensus.app/papers/details/ab4e6f15819a5eacb90575009b51c1c9/?utm_source=claude_desktop",
                    "authors": "Ziyu Cui et al.",
                    "year": 2024
                },
                {
                    "n": 29,
                    "title": "Simple Testing Can Expose Most Critical Transaction Bugs: Understanding and Detecting Write-Specific Serializability Violations in Database Systems",
                    "url": "https://consensus.app/papers/details/63f8c2b6b0ea54a599b7ac011e4093c0/?utm_source=claude_desktop",
                    "authors": "Ziyu Cui et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 140 transaction bugs across six engines show?": [
        {
            "area": "databases",
            "claimId": "databases-25",
            "claim": "Faulty transaction processing in production engines produces incorrect database states: 140 bugs across six engines, and a serial-schedule oracle found 22 new violations in their latest versions",
            "grade": "moderate",
            "boundary": "MySQL, PostgreSQL, SQLite, MariaDB, CockroachDB and TiDB [28]; the same six under generated schedules [29]. About engine bugs, not about isolation levels",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Understanding Transaction Bugs in Database Systems",
                    "url": "https://consensus.app/papers/details/ab4e6f15819a5eacb90575009b51c1c9/?utm_source=claude_desktop",
                    "authors": "Ziyu Cui et al.",
                    "year": 2024
                },
                {
                    "n": 29,
                    "title": "Simple Testing Can Expose Most Critical Transaction Bugs: Understanding and Detecting Write-Specific Serializability Violations in Database Systems",
                    "url": "https://consensus.app/papers/details/63f8c2b6b0ea54a599b7ac011e4093c0/?utm_source=claude_desktop",
                    "authors": "Ziyu Cui et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did 195 projects show after five years?": [
        {
            "area": "databases",
            "claimId": "databases-28",
            "claim": "Only a small number of 195 open-source projects evolve their schema and their code in sync; schema change comes early in a project's life and slows sharply after five years",
            "grade": "moderate",
            "boundary": "195 open-source projects with schema histories on GitHub; synchronicity defined with a bounded lag",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Joint Source and Schema Evolution: Insights from a Study of 195 FOSS Projects",
                    "url": "https://consensus.app/papers/details/5f7a477a9ad2510aa1a3cfb551e2d42e/?utm_source=claude_desktop",
                    "authors": "Panos Vassiliadis et al.",
                    "year": 2023
                },
                {
                    "n": 33,
                    "title": "Profiles of Schema Evolution in Free Open Source Software Projects",
                    "url": "https://consensus.app/papers/details/a49051a189f9517d95387d842eeab652/?utm_source=claude_desktop",
                    "authors": "Panos Vassiliadis",
                    "year": 2021
                }
            ]
        }
    ],
    "What did 2,925 systems name as the top schema smell?": [
        {
            "area": "databases",
            "claimId": "databases-53",
            "claim": "Index abuse is the most frequent database schema smell across 2,925 production systems, and using an ORM does not immunise an application from schema smells",
            "grade": "moderate",
            "boundary": "357 industrial and 2,568 open-source systems, 629 million lines, via the DbDeo tool. Index abuse is the smell of too many or wrong indexes, detected statically",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Smelly Relations: Measuring and Understanding Database Schema Quality",
                    "url": "https://consensus.app/papers/details/c3aa95c40ec45f23a104f171db23a11f/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did 2,925 systems show about ORM use?": [
        {
            "area": "databases",
            "claimId": "databases-53",
            "claim": "Index abuse is the most frequent database schema smell across 2,925 production systems, and using an ORM does not immunise an application from schema smells",
            "grade": "moderate",
            "boundary": "357 industrial and 2,568 open-source systems, 629 million lines, via the DbDeo tool. Index abuse is the smell of too many or wrong indexes, detected statically",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Smelly Relations: Measuring and Understanding Database Schema Quality",
                    "url": "https://consensus.app/papers/details/c3aa95c40ec45f23a104f171db23a11f/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did 20 Apache projects show about SQL tasks?": [
        {
            "area": "databases",
            "claimId": "databases-54",
            "claim": "SQL development tasks take significantly longer to complete and need significantly more code changes than tasks without SQL, across 20 Apache projects",
            "grade": "moderate",
            "boundary": "20 Apache projects; time-to-completion and code churn per task",
            "role": "key",
            "sources": [
                {
                    "n": 58,
                    "title": "Studying the characteristics of SQL-related development tasks: An empirical study",
                    "url": "https://consensus.app/papers/details/45725edd5daf518cb99bd01576891b9f/?utm_source=claude_desktop",
                    "authors": "D. A. D. Costa et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did 221,171 real schemas show about declarations?": [
        {
            "area": "databases",
            "claimId": "databases-50",
            "claim": "Across 221,171 real schemas on GitHub, 1.7 million tables carry about 700 thousand foreign key relationships, so most tables declare none",
            "grade": "moderate",
            "boundary": "221,171 schemas from SQL files on GitHub. A count of declared relationships, not of intended ones",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "SchemaPile: A Large Collection of Relational Database Schemas",
                    "url": "https://consensus.app/papers/details/ca686c77641f55629fee63d7eeb8f7bf/?utm_source=claude_desktop",
                    "authors": "Till Döhmen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did 423 bugs say about one shared checklist?": [
        {
            "area": "databases",
            "claimId": "databases-16",
            "claim": "Across 423 database-access bugs in seven Java applications, SQL query, schema and API bugs cover 84 percent; SQL query bugs dominate with JDBC and API bugs dominate with Hibernate",
            "grade": "moderate",
            "boundary": "Seven large Java open-source applications on MySQL or PostgreSQL, 423 manually classified bugs",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "An Empirical Study on the Characteristics of Database Access Bugs in Java Applications",
                    "url": "https://consensus.app/papers/details/cdbb915bbbdc525f8fe71330b1d84fe6/?utm_source=claude_desktop",
                    "authors": "Wei Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did 95 industrial scenarios demonstrate?": [
        {
            "area": "databases",
            "claimId": "databases-59",
            "claim": "A schema change that needs a full table lock can be run with zero downtime by keeping both schema versions live and migrating the data underneath, at acceptable overhead, across 95 industrial evolution scenarios",
            "grade": "moderate",
            "boundary": "19 synthetic and 95 industrial evolution scenarios on the QuantumDB prototype, 2017 [65]; the shortcomings of earlier tools, avoidable downtime and no foreign key support, are in the workshop version [140]",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Zero-Downtime SQL Database Schema Evolution for Continuous Deployment",
                    "url": "https://consensus.app/papers/details/7507d48ed2b456b3b9a213c3a925a3e3/?utm_source=claude_desktop",
                    "authors": "M. D. Jong et al.",
                    "year": 2017
                },
                {
                    "n": 140,
                    "title": "Continuous Deployment and Schema Evolution in SQL Databases",
                    "url": "https://consensus.app/papers/details/92b7c8bc3e3e5819a78f5444e6ab09fb/?utm_source=claude_desktop",
                    "authors": "M. D. Jong et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did a benchmarking study find about that?": [
        {
            "area": "databases",
            "claimId": "databases-70",
            "claim": "Java-based benchmark harnesses distort tail-latency observations, and the usual focus on throughput hides it",
            "grade": "moderate",
            "boundary": "Java-based benchmarking harnesses; a demonstration rather than a survey",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Tell-Tale Tail Latencies: Pitfalls and Perils in Database Benchmarking",
                    "url": "https://consensus.app/papers/details/fcc74cc38d5152679065bdf98678380c/?utm_source=claude_desktop",
                    "authors": "Michael Fruth et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did a data-driven error-message study conclude?": [
        {
            "area": "databases",
            "claimId": "databases-108",
            "claim": "Enhanced SQL error messages let query writers fix errors faster than PostgreSQL's messages do, and the general qualities of a good error message do not by themselves predict SQL fixing success",
            "grade": "moderate",
            "boundary": "A controlled comparison against PostgreSQL messages [114]; 128 messages from eight engines and 4,796 queries from 311 participants under regression analysis [115]",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Enhanced SQL error messages facilitate faster error fixing",
                    "url": "https://consensus.app/papers/details/4b140dbbc3f75112ac5f5a370ca64fe8/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus et al.",
                    "year": 2025
                },
                {
                    "n": 115,
                    "title": "Framework for SQL Error Message Design: A Data-Driven Approach",
                    "url": "https://consensus.app/papers/details/3f10830ef22752d2b5ed6314d848c5c0/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a fault-injection file system add to that?": [
        {
            "area": "databases",
            "claimId": "databases-39",
            "claim": "Injecting lost and torn writes reproduces known durability bugs and finds new ones in PostgreSQL, etcd, ZooKeeper, Redis and LevelDB",
            "grade": "moderate",
            "boundary": "Seven systems under lost and torn write injection on a simulated POSIX file system",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "When Amnesia Strikes: Understanding and Reproducing Data Loss Bugs with Fault Injection",
                    "url": "https://consensus.app/papers/details/0e99ed0d1a8353ebb52415d2bb1d4fb9/?utm_source=claude_desktop",
                    "authors": "Maria Ramos et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a human study find about predicting that?": [
        {
            "area": "databases",
            "claimId": "databases-101",
            "claim": "SQL's treatment of NULL causes multiple distinct problems in everyday use according to a survey of database practitioners, and humans find the outcome of a test hard to predict when NULL meets a foreign key or a CHECK constraint",
            "grade": "moderate",
            "boundary": "A practitioner survey on null usage [103] and a human study of 96 generated schema tests [104]. The survey also finds foundational null research aimed at problems of limited practical relevance",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Troubles with Nulls, Views from the Users",
                    "url": "https://consensus.app/papers/details/d079f85c996c5d41bbb17cdf5cc8f659/?utm_source=claude_desktop",
                    "authors": "Etienne Toussaint et al.",
                    "year": 2022
                },
                {
                    "n": 104,
                    "title": "What Factors Make SQL Test Cases Understandable for Testers? A Human Study of Automated Test Data Generation Techniques",
                    "url": "https://consensus.app/papers/details/aad88b43084d57359cc56ac0ecb20dd2/?utm_source=claude_desktop",
                    "authors": "Abdullah Alsharif et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did a judge with millions of submissions find?": [
        {
            "area": "databases",
            "claimId": "databases-110",
            "claim": "A SQL query that passes its test cases can still be wrong: 110,000 false-positive queries, about two percent, in one online judge, including a class of deceptive errors that satisfy the tests and not the problem",
            "grade": "moderate",
            "boundary": "One large online judge for SQL assessment, over five million submissions [117]. An educational setting; the mechanism, that test sets under-detect, is general",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "False Positives and Deceptive Errors in SQL Assessment: A Large-Scale Analysis of Online Judge Systems",
                    "url": "https://consensus.app/papers/details/2aa8ef4b39f651f9b2659aa926d4d8ec/?utm_source=claude_desktop",
                    "authors": "Jinshui Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a large SQL judge find?": [
        {
            "area": "databases",
            "claimId": "databases-110",
            "claim": "A SQL query that passes its test cases can still be wrong: 110,000 false-positive queries, about two percent, in one online judge, including a class of deceptive errors that satisfy the tests and not the problem",
            "grade": "moderate",
            "boundary": "One large online judge for SQL assessment, over five million submissions [117]. An educational setting; the mechanism, that test sets under-detect, is general",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "False Positives and Deceptive Errors in SQL Assessment: A Large-Scale Analysis of Online Judge Systems",
                    "url": "https://consensus.app/papers/details/2aa8ef4b39f651f9b2659aa926d4d8ec/?utm_source=claude_desktop",
                    "authors": "Jinshui Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a large SQL judge measure?": [
        {
            "area": "databases",
            "claimId": "databases-110",
            "claim": "A SQL query that passes its test cases can still be wrong: 110,000 false-positive queries, about two percent, in one online judge, including a class of deceptive errors that satisfy the tests and not the problem",
            "grade": "moderate",
            "boundary": "One large online judge for SQL assessment, over five million submissions [117]. An educational setting; the mechanism, that test sets under-detect, is general",
            "role": "key",
            "sources": [
                {
                    "n": 117,
                    "title": "False Positives and Deceptive Errors in SQL Assessment: A Large-Scale Analysis of Online Judge Systems",
                    "url": "https://consensus.app/papers/details/2aa8ef4b39f651f9b2659aa926d4d8ec/?utm_source=claude_desktop",
                    "authors": "Jinshui Wang et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did a main-memory design measure?": [
        {
            "area": "databases",
            "claimId": "databases-24",
            "claim": "Serializable execution on a multi-version engine can cost very little over snapshot isolation",
            "grade": "moderate",
            "boundary": "HyPer, a main-memory engine [27]. On disk, PostgreSQL's serializable snapshot isolation runs only slightly below snapshot isolation and beats two-phase locking on read-heavy workloads [88][89], so the direction holds on both",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Fast Serializable Multi-Version Concurrency Control for Main-Memory Database Systems",
                    "url": "https://consensus.app/papers/details/0ebd639ffe01579fa235a0ae58804a0d/?utm_source=claude_desktop",
                    "authors": "Thomas Neumann et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-80",
            "claim": "Serializable isolation is too slow to use in production",
            "grade": "folklore",
            "boundary": "The reason engines default to weaker levels. [27] measures serializable execution on a main-memory engine at very little cost over snapshot isolation, and [88] measures PostgreSQL's on disk only slightly below it",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did a million executions correlate suboptimality with?": [
        {
            "area": "databases",
            "claimId": "databases-69",
            "claim": "The prevalence of empirically suboptimal plans correlates with the number of operators an engine supports, across four engines and over a million executions",
            "grade": "moderate",
            "boundary": "Four engines, thousands of queries and over a million executions; a correlational and structural-equation model, not an experiment on operator count",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Identifying the Root Causes of DBMS Suboptimality",
                    "url": "https://consensus.app/papers/details/d81d280aa8e05d9099a774fb815fc973/?utm_source=claude_desktop",
                    "authors": "Sabah Currim et al.",
                    "year": 2024
                },
                {
                    "n": 80,
                    "title": "Have query optimizers hit the wall?",
                    "url": "https://consensus.app/papers/details/90931134987558ca8a3c7006970306f5/?utm_source=claude_desktop",
                    "authors": "R. Snodgrass et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did a modern multi-version design keep?": [
        {
            "area": "databases",
            "claimId": "databases-24",
            "claim": "Serializable execution on a multi-version engine can cost very little over snapshot isolation",
            "grade": "moderate",
            "boundary": "HyPer, a main-memory engine [27]. On disk, PostgreSQL's serializable snapshot isolation runs only slightly below snapshot isolation and beats two-phase locking on read-heavy workloads [88][89], so the direction holds on both",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Fast Serializable Multi-Version Concurrency Control for Main-Memory Database Systems",
                    "url": "https://consensus.app/papers/details/0ebd639ffe01579fa235a0ae58804a0d/?utm_source=claude_desktop",
                    "authors": "Thomas Neumann et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-80",
            "claim": "Serializable isolation is too slow to use in production",
            "grade": "folklore",
            "boundary": "The reason engines default to weaker levels. [27] measures serializable execution on a main-memory engine at very little cost over snapshot isolation, and [88] measures PostgreSQL's on disk only slightly below it",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did a modern MVCC design measure?": [
        {
            "area": "databases",
            "claimId": "databases-24",
            "claim": "Serializable execution on a multi-version engine can cost very little over snapshot isolation",
            "grade": "moderate",
            "boundary": "HyPer, a main-memory engine [27]. On disk, PostgreSQL's serializable snapshot isolation runs only slightly below snapshot isolation and beats two-phase locking on read-heavy workloads [88][89], so the direction holds on both",
            "role": "key",
            "sources": [
                {
                    "n": 27,
                    "title": "Fast Serializable Multi-Version Concurrency Control for Main-Memory Database Systems",
                    "url": "https://consensus.app/papers/details/0ebd639ffe01579fa235a0ae58804a0d/?utm_source=claude_desktop",
                    "authors": "Thomas Neumann et al.",
                    "year": 2015
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-80",
            "claim": "Serializable isolation is too slow to use in production",
            "grade": "folklore",
            "boundary": "The reason engines default to weaker levels. [27] measures serializable execution on a main-memory engine at very little cost over snapshot isolation, and [88] measures PostgreSQL's on disk only slightly below it",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did a serial-schedule oracle find in six current engines?": [
        {
            "area": "databases",
            "claimId": "databases-25",
            "claim": "Faulty transaction processing in production engines produces incorrect database states: 140 bugs across six engines, and a serial-schedule oracle found 22 new violations in their latest versions",
            "grade": "moderate",
            "boundary": "MySQL, PostgreSQL, SQLite, MariaDB, CockroachDB and TiDB [28]; the same six under generated schedules [29]. About engine bugs, not about isolation levels",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Understanding Transaction Bugs in Database Systems",
                    "url": "https://consensus.app/papers/details/ab4e6f15819a5eacb90575009b51c1c9/?utm_source=claude_desktop",
                    "authors": "Ziyu Cui et al.",
                    "year": 2024
                },
                {
                    "n": 29,
                    "title": "Simple Testing Can Expose Most Critical Transaction Bugs: Understanding and Detecting Write-Specific Serializability Violations in Database Systems",
                    "url": "https://consensus.app/papers/details/63f8c2b6b0ea54a599b7ac011e4093c0/?utm_source=claude_desktop",
                    "authors": "Ziyu Cui et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did a study call that accumulation?": [
        {
            "area": "databases",
            "claimId": "databases-51",
            "claim": "Application developers building on schema-free NoSQL stores still carry an implicit schema, and its design and evolution can be extracted from their code",
            "grade": "moderate",
            "boundary": "Ten Java projects using object-NoSQL mappers; the schema is inferred from code, not declared",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "An Empirical Study on the Design and Evolution of NoSQL Database Schemas",
                    "url": "https://consensus.app/papers/details/9c090aa6e4705239805f119a038fb16f/?utm_source=claude_desktop",
                    "authors": "Stefanie Scherzinger et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did a study of 103 crash-recovery bugs find?": [
        {
            "area": "databases",
            "claimId": "databases-41",
            "claim": "Crash recovery mechanisms such as write-ahead logging are themselves a source of bugs: 103 crash-recovery bugs across four distributed stores",
            "grade": "moderate",
            "boundary": "ZooKeeper, Hadoop MapReduce, Cassandra and HBase: distributed stores. A single-node engine is a different setting, and the claim is kept for the mechanism and not the count",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "An empirical study on crash recovery bugs in large-scale distributed systems",
                    "url": "https://consensus.app/papers/details/ea8fd288c1e7519d931cfaee59b4a272/?utm_source=claude_desktop",
                    "authors": "Yu Gao et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did a study of 91 such cases find?": [
        {
            "area": "databases",
            "claimId": "databases-113",
            "claim": "Every one of eight popular web applications coordinates some database operations in application code rather than in database transactions, up to sixteen times each; 71 of 91 such ad hoc transactions are critical and 53 have correctness issues, 33 confirmed by developers",
            "grade": "moderate",
            "boundary": "Eight popular open-source web applications [120], with the journal version [121] the same study. One research group",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Ad Hoc Transactions in Web Applications: The Good, the Bad, and the Ugly",
                    "url": "https://consensus.app/papers/details/34c1a4e6db1959069a56fbf2f2e66304/?utm_source=claude_desktop",
                    "authors": "Chuzhe Tang et al.",
                    "year": 2022
                },
                {
                    "n": 121,
                    "title": "Ad Hoc Transactions through the Looking Glass: An Empirical Study of Application-Level Transactions in Web Applications",
                    "url": "https://consensus.app/papers/details/e25d30844f4e5372ba20c1bdfe0b0af7/?utm_source=claude_desktop",
                    "authors": "Zhaoguo Wang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a study of embedded schemas find?": [
        {
            "area": "databases",
            "claimId": "databases-34",
            "claim": "Schema change patterns and frequency in embedded databases differ from those in enterprise databases",
            "grade": "moderate",
            "boundary": "Four open-source programs with embedded schemas (Firefox, Monotone, BiblioteQ, Vienna), 18 cumulative years",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Schema evolution analysis for embedded databases",
                    "url": "https://consensus.app/papers/details/f9313458860354a2b0d367465e23fc81/?utm_source=claude_desktop",
                    "authors": "Shengfeng Wu et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What did a study of six engines find?": [
        {
            "area": "databases",
            "claimId": "databases-68",
            "claim": "All six popular engines tested delivered less than expected on NVMe storage, because their I/O size, parallelism and sequentiality assumptions were tuned for older devices",
            "grade": "moderate",
            "boundary": "Six popular databases on NVMe SSDs via configuration tuning; 17 mismatches reported and 15 confirmed",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "When Database Meets New Storage Devices: Understanding and Exposing Performance Mismatches via Configurations",
                    "url": "https://consensus.app/papers/details/4e6ffcf1a9c35b9f9f5626f331ce066f/?utm_source=claude_desktop",
                    "authors": "Haochen He et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a study of six file systems find?": [
        {
            "area": "databases",
            "claimId": "databases-37",
            "claim": "The correctness of an application's crash-consistency protocol depends on persistence properties that vary widely across six Linux file systems, and eleven widely used systems carried 60 crash vulnerabilities between them",
            "grade": "moderate",
            "boundary": "Six Linux file systems and eleven applications in 2014. About application update protocols, not engine internals alone",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "All File Systems Are Not Created Equal: On the Complexity of Crafting Crash-Consistent Applications",
                    "url": "https://consensus.app/papers/details/cc865cc4398b5298b4a7eb0bdf411c6b/?utm_source=claude_desktop",
                    "authors": "Thanumalayan Sankaranarayana Pillai et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did a study of ten such projects find?": [
        {
            "area": "databases",
            "claimId": "databases-51",
            "claim": "Application developers building on schema-free NoSQL stores still carry an implicit schema, and its design and evolution can be extracted from their code",
            "grade": "moderate",
            "boundary": "Ten Java projects using object-NoSQL mappers; the schema is inferred from code, not declared",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "An Empirical Study on the Design and Evolution of NoSQL Database Schemas",
                    "url": "https://consensus.app/papers/details/9c090aa6e4705239805f119a038fb16f/?utm_source=claude_desktop",
                    "authors": "Stefanie Scherzinger et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did a study of that task find?": [
        {
            "area": "databases",
            "claimId": "databases-123",
            "claim": "Updating application code to match a changed schema is error-prone and time-consuming for developers, and static analysis can automate the refactoring and the consistency check for Rails and Django applications",
            "grade": "moderate",
            "boundary": "A tool evaluated on Rails and Django applications [131]; the prior study it cites is [11]. Consistent with [35] on Java",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Automated Code Refactoring upon Database-Schema Changes in Web Applications",
                    "url": "https://consensus.app/papers/details/f4295dbb96d951a39c1763c39960df69/?utm_source=claude_desktop",
                    "authors": "Sophie Xie et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did a survey of popular engines show?": [
        {
            "area": "databases",
            "claimId": "databases-109",
            "claim": "Popular engines detect semantic errors and complications in a query during planning and yet often do not tell the user, so a query that runs is not a query that was checked",
            "grade": "moderate",
            "boundary": "A demonstration across several popular engines of what the planner detects and what it reports [116]",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Query Execution Plans and Semantic Errors: Usability and Educational Opportunities",
                    "url": "https://consensus.app/papers/details/38cca59eadc35a2f84c88f0162f529d0/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus",
                    "year": 2023
                }
            ]
        }
    ],
    "What did a TPC-C comparison of configurations find?": [
        {
            "area": "databases",
            "claimId": "databases-17",
            "claim": "ORM configuration changes both performance and energy consumption on a TPC-C workload, so the default configuration is not the efficient one",
            "grade": "moderate",
            "boundary": "Java ORM frameworks on an ORM port of TPC-C, measuring execution time, memory and energy",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Understanding the Performance-Energy Tradeoffs of Object-Relational Mapping Frameworks",
                    "url": "https://consensus.app/papers/details/3aaedb8b16ef59099846e2221c14aa11/?utm_source=claude_desktop",
                    "authors": "Alexandre Bonvoisin et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did adding a robustness metric to selection buy?": [
        {
            "area": "databases",
            "claimId": "databases-09",
            "claim": "Choosing the plan that is robust to estimation error, rather than the plan with the lowest estimated cost, gives up to a 3.49x speedup on real and synthetic benchmarks",
            "grade": "moderate",
            "boundary": "Real-world and synthetic benchmarks on one research prototype; the 3.49x is a maximum, not a typical gain",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Robustness Metrics for Relational Query Execution Plans",
                    "url": "https://consensus.app/papers/details/66f4e714b96d5f47a717fbecdbe77747/?utm_source=claude_desktop",
                    "authors": "Florian Wolf et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did adjusting fillfactor buy?": [
        {
            "area": "databases",
            "claimId": "databases-130",
            "claim": "Frequent updates to the same rows in PostgreSQL create dead tuples and vacuum overhead, and leaving room in each page for heap-only-tuple updates reduces both read and write latency for high-update workloads",
            "grade": "moderate",
            "boundary": "One tuning study of fillfactor and HOT updates on PostgreSQL, five citations, in a low-profile venue [137]. The mechanism is the engine's documented one; the measurement is thin",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Reducing postgreSQL read and write latencies through optimized fillfactor and hot percentages for high-update applications",
                    "url": "https://consensus.app/papers/details/19b0bcb9b33b5ad69820a1ddc06b1446/?utm_source=claude_desktop",
                    "authors": "Murali Natti",
                    "year": 2023
                }
            ]
        }
    ],
    "What did adversarial testing of twelve such applications verify?": [
        {
            "area": "databases",
            "claimId": "databases-114",
            "claim": "Weak isolation and misused transactions in web applications are exploitable through their public APIs: 22 verified attacks across twelve e-commerce applications deployed on over two million sites corrupt inventory, over-spend gift cards and steal stock, and one such attack bankrupted a Bitcoin exchange",
            "grade": "moderate",
            "boundary": "Twelve self-hosted e-commerce applications in four languages, analysed from dynamic traces [122]. The exchange case is reported, not reproduced",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "ACIDRain: Concurrency-Related Attacks on Database-Backed Web Applications",
                    "url": "https://consensus.app/papers/details/5bb7347fee975e80ba61fe7dc3a3aaf2/?utm_source=claude_desktop",
                    "authors": "Todd Warszawski et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-120",
            "claim": "Wrapping related operations in a transaction protects them from race conditions",
            "grade": "folklore",
            "boundary": "The commonly accepted remedy. [124] finds engine defaults leave transactions exposed to anomalies and adjustments rare, and [122] exploits exactly that through public APIs in twelve deployed applications",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did auto-increment measure better on?": [
        {
            "area": "databases",
            "claimId": "databases-97",
            "claim": "Auto-increment keys insert faster and store smaller than UUID keys, the speed gap is small on PostgreSQL, and a random-ordered key wins only when the working set exceeds memory and the pages touched can be bounded",
            "grade": "moderate",
            "boundary": "Two zero-citation studies: a CSV bulk-load comparison on PostgreSQL and MongoDB [98] and a B+-tree write analysis of GUID against IDENTITY ordering [99]. The direction transfers; the numbers do not",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Pengujian Perfoma UUID Sebagai Primary Key Pada Database PostgreSQL Dan MongoDB",
                    "url": "https://consensus.app/papers/details/0d4f52d8dee1512782ade784d196b7f0/?utm_source=claude_desktop",
                    "authors": "Muhamad Kamal Shamlan et al.",
                    "year": 2025
                },
                {
                    "n": 99,
                    "title": "Performance analysis of write operations in identity and UUID ordered tables",
                    "url": "https://consensus.app/papers/details/70b12c92594255d0ac7d5d0708f788af/?utm_source=claude_desktop",
                    "authors": "Maciej Penar",
                    "year": 2020
                }
            ]
        }
    ],
    "What did automated per-instance tuning save without breaching service levels?": [
        {
            "area": "databases",
            "claimId": "databases-73",
            "claim": "Buffer-pool memory is the usual bottleneck of a cloud OLTP instance, and tuning it per instance cut memory 17 percent across 10,000 production instances without breaching response-time limits",
            "grade": "moderate",
            "boundary": "Over 10,000 OLTP cloud instances at one provider; buffer pool is the memory bottleneck there",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "iBTune: Individualized Buffer Tuning for Large-scale Cloud Databases",
                    "url": "https://consensus.app/papers/details/81437a90fbef5cdd9a06b9982ee9592b/?utm_source=claude_desktop",
                    "authors": "Jian Tan et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did automatic index management find to reclaim?": [
        {
            "area": "databases",
            "claimId": "databases-55",
            "claim": "Continuous automatic index management on customer workloads found a 15 percent performance gain and a 60 percent space reclamation potential from dropping unused indexes",
            "grade": "moderate",
            "boundary": "Oracle 19c and Autonomous Database, on customer and public workloads. The 60 percent is potential, not realised",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Automatic Indexing in Oracle",
                    "url": "https://consensus.app/papers/details/4dd1e9ed80cd537fb354eeff2440a2e4/?utm_source=claude_desktop",
                    "authors": "Sunil Chakkappen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did automating database deployment do in three cases?": [
        {
            "area": "databases",
            "claimId": "databases-124",
            "claim": "Introducing continuous integration and deployment for database applications reduced failed deployments, improved their stability and raised the number of deployments in three industrial cases, and developers reported lower cognitive load",
            "grade": "moderate",
            "boundary": "Three industrial cases at one consultancy, reported twice by the same group [138][139]. Fixed release windows are what the finding questions",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "On the importance of CI/CD practices for database applications",
                    "url": "https://consensus.app/papers/details/b9d9e0482c0a5dd2a34e48c54caa0338/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2024
                },
                {
                    "n": 139,
                    "title": "Measuring the Benefits of CI/CD Practices for Database Application Development",
                    "url": "https://consensus.app/papers/details/1aad60920f2454f388c5440ad4fd3985/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did automating migration and query rewriting require?": [
        {
            "area": "databases",
            "claimId": "databases-63",
            "claim": "Schema evolution remains error-prone and time-consuming for lack of tooling: Wikipedia alone went through more than 170 schema versions, and 15 evolution histories hold almost 2,000 schema changes",
            "grade": "moderate",
            "boundary": "Wikipedia and public scientific databases [70]; 15 evolution histories and almost 2,000 steps [69]",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Automating the database schema evolution process",
                    "url": "https://consensus.app/papers/details/9ee745b919db5de197c796c16849f6fc/?utm_source=claude_desktop",
                    "authors": "C. Curino et al.",
                    "year": 2013
                },
                {
                    "n": 70,
                    "title": "Graceful database schema evolution: the PRISM workbench",
                    "url": "https://consensus.app/papers/details/6315b72fad615acc88849e95f73c716a/?utm_source=claude_desktop",
                    "authors": "C. Curino et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What did automation measure on that risk?": [
        {
            "area": "databases",
            "claimId": "databases-124",
            "claim": "Introducing continuous integration and deployment for database applications reduced failed deployments, improved their stability and raised the number of deployments in three industrial cases, and developers reported lower cognitive load",
            "grade": "moderate",
            "boundary": "Three industrial cases at one consultancy, reported twice by the same group [138][139]. Fixed release windows are what the finding questions",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "On the importance of CI/CD practices for database applications",
                    "url": "https://consensus.app/papers/details/b9d9e0482c0a5dd2a34e48c54caa0338/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2024
                },
                {
                    "n": 139,
                    "title": "Measuring the Benefits of CI/CD Practices for Database Application Development",
                    "url": "https://consensus.app/papers/details/1aad60920f2454f388c5440ad4fd3985/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did automation research find the manual task to be?": [
        {
            "area": "databases",
            "claimId": "databases-123",
            "claim": "Updating application code to match a changed schema is error-prone and time-consuming for developers, and static analysis can automate the refactoring and the consistency check for Rails and Django applications",
            "grade": "moderate",
            "boundary": "A tool evaluated on Rails and Django applications [131]; the prior study it cites is [11]. Consistent with [35] on Java",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Automated Code Refactoring upon Database-Schema Changes in Web Applications",
                    "url": "https://consensus.app/papers/details/f4295dbb96d951a39c1763c39960df69/?utm_source=claude_desktop",
                    "authors": "Sophie Xie et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did avoiding them buy in two applications?": [
        {
            "area": "databases",
            "claimId": "databases-19",
            "claim": "Removing eighteen deadlocks found in two ORM-based e-commerce applications improved throughput by up to 39.5x",
            "grade": "moderate",
            "boundary": "Two open-source Java e-commerce applications (Broadleaf, Shopizer); the 39.5x is the larger of the two",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Database Deadlock Diagnosis for Large-Scale ORM-Based Web Applications",
                    "url": "https://consensus.app/papers/details/f0fdc4c7562a5eaf9a2eb930fe625aec/?utm_source=claude_desktop",
                    "authors": "Zhiyuan Dong et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did benchmarks measure against snapshot isolation?": [
        {
            "area": "databases",
            "claimId": "databases-88",
            "claim": "PostgreSQL's serializable isolation, built on serializable snapshot isolation, performs only slightly below snapshot isolation and significantly beats two-phase locking on read-intensive workloads",
            "grade": "moderate",
            "boundary": "PostgreSQL 9.1 on several benchmarks [88]; the algorithm's original implementation on a relational engine [89]. Read-intensive workloads show the largest advantage over two-phase locking",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Serializable Snapshot Isolation in PostgreSQL",
                    "url": "https://consensus.app/papers/details/ddcc144157f2502f870bc20ec31f0fd0/?utm_source=claude_desktop",
                    "authors": "Dan R. K. Ports et al.",
                    "year": 2012
                },
                {
                    "n": 89,
                    "title": "Serializable isolation for snapshot databases",
                    "url": "https://consensus.app/papers/details/992c6cb6360555b98667510cf98f61fa/?utm_source=claude_desktop",
                    "authors": "Michael J. Cahill et al.",
                    "year": 2009
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-80",
            "claim": "Serializable isolation is too slow to use in production",
            "grade": "folklore",
            "boundary": "The reason engines default to weaker levels. [27] measures serializable execution on a main-memory engine at very little cost over snapshot isolation, and [88] measures PostgreSQL's on disk only slightly below it",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did block reads do on PostgreSQL?": [
        {
            "area": "databases",
            "claimId": "databases-45",
            "claim": "Full denormalisation degraded PostgreSQL read performance by 1.95x to 2.91x on TPC-H queries, because wider rows cut page density and multiplied block reads, while composite indexes on the normalised schema matched or beat both",
            "grade": "moderate",
            "boundary": "PostgreSQL 15 row store, six TPC-H queries, scale factors 0.1 to 5, default 4MB work_mem. The wider table exceeded the shared buffer pool",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Read Fast, Write Carefully: Empirical Evidence on the Performance Trade-Offs of Denormalization in PostgreSQL under TPC-H Workloads",
                    "url": "https://consensus.app/papers/details/8a699cf6241c5817a154f59a96051e9c/?utm_source=claude_desktop",
                    "authors": "L. Mendonça et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did changing the configuration affect?": [
        {
            "area": "databases",
            "claimId": "databases-17",
            "claim": "ORM configuration changes both performance and energy consumption on a TPC-C workload, so the default configuration is not the efficient one",
            "grade": "moderate",
            "boundary": "Java ORM frameworks on an ORM port of TPC-C, measuring execution time, memory and energy",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Understanding the Performance-Energy Tradeoffs of Object-Relational Mapping Frameworks",
                    "url": "https://consensus.app/papers/details/3aaedb8b16ef59099846e2221c14aa11/?utm_source=claude_desktop",
                    "authors": "Alexandre Bonvoisin et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did collateral evolution measurement show?": [
        {
            "area": "databases",
            "claimId": "databases-30",
            "claim": "Evolving an application separately from its database or its storage format causes data loss, program failure or degraded performance",
            "grade": "moderate",
            "boundary": "Two open-source applications and three database file formats, 2009",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Collateral evolution of applications and databases",
                    "url": "https://consensus.app/papers/details/7585395fb9c25dcc89c95bc4beb135b6/?utm_source=claude_desktop",
                    "authors": "Dien-Yen Lin et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What did comparing eight advisors show?": [
        {
            "area": "databases",
            "claimId": "databases-56",
            "claim": "Index selection algorithms differ widely in solution quality and runtime, and none dominates across the Join Order, TPC-H and TPC-DS benchmarks",
            "grade": "moderate",
            "boundary": "Eight algorithms on JOB, TPC-H and TPC-DS, analytical workloads",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Magic mirror in my hand, which is the best in the land?",
                    "url": "https://consensus.app/papers/details/9b89e5945e67561fa4d43e9137eee049/?utm_source=claude_desktop",
                    "authors": "Jan Kossmann et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did comparisons on disk find?": [
        {
            "area": "databases",
            "claimId": "databases-58",
            "claim": "On disk, the B+-tree performs well across workload types and datasets, and a learned index beats it only on a specific workload",
            "grade": "moderate",
            "boundary": "Four learned indexes against the B+-tree on disk, across workload types and datasets, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Updatable Learned Indexes Meet Disk-Resident DBMS - From Evaluations to Design Choices",
                    "url": "https://consensus.app/papers/details/b56531121aec5c5d977dca60d1b5c96f/?utm_source=claude_desktop",
                    "authors": "Hai Lan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did compressing hardware do to that claim?": [
        {
            "area": "databases",
            "claimId": "databases-64",
            "claim": "On ordinary storage an LSM-tree has lower write amplification and space cost than a B-tree, and the gap closes on hardware with built-in transparent compression",
            "grade": "moderate",
            "boundary": "One commercial drive with built-in transparent compression against RocksDB; a B-tree redesigned for that hardware",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Closing the B-tree vs. LSM-tree Write Amplification Gap on Modern Storage Hardware with Built-in Transparent Compression",
                    "url": "https://consensus.app/papers/details/ccacf552425c59b8965bc2e3af27c28d/?utm_source=claude_desktop",
                    "authors": "Yifan Qiao et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-84",
            "claim": "An LSM-tree is always the better engine for writes and a B-tree for reads",
            "grade": "folklore",
            "boundary": "The received design rule. [71] closes the write-amplification gap on compressing hardware, and [73] and [66] record the write stalls the rule omits",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did contention-aware ordering measure?": [
        {
            "area": "databases",
            "claimId": "databases-117",
            "claim": "Which waiting transaction is granted a contended lock first matters: contention-aware scheduling cut overall transaction latency by up to 300 times against the first-in-first-out default, and the simpler variant became MySQL's default scheduler",
            "grade": "moderate",
            "boundary": "TPC-C and a microbenchmark on one popular engine; LDSF shipped as the default in MySQL 8.0.3 and later [125]",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Contention-Aware Lock Scheduling for Transactional Databases",
                    "url": "https://consensus.app/papers/details/2cdaf53ef9a25227bb51c51a96b09c09/?utm_source=claude_desktop",
                    "authors": "Boyu Tian et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did contention-aware scheduling measure against FIFO?": [
        {
            "area": "databases",
            "claimId": "databases-117",
            "claim": "Which waiting transaction is granted a contended lock first matters: contention-aware scheduling cut overall transaction latency by up to 300 times against the first-in-first-out default, and the simpler variant became MySQL's default scheduler",
            "grade": "moderate",
            "boundary": "TPC-C and a microbenchmark on one popular engine; LDSF shipped as the default in MySQL 8.0.3 and later [125]",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Contention-Aware Lock Scheduling for Transactional Databases",
                    "url": "https://consensus.app/papers/details/2cdaf53ef9a25227bb51c51a96b09c09/?utm_source=claude_desktop",
                    "authors": "Boyu Tian et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What did dataflow analysis achieve that grep cannot?": [
        {
            "area": "databases",
            "claimId": "databases-121",
            "claim": "Static dataflow analysis can predict which application code a schema change affects with no false negatives and few false positives, in under two minutes over 62 versions of a commercial system with up to 101 tables and 568 stored procedures, but only with context-sensitive analysis",
            "grade": "moderate",
            "boundary": "One commercial content management system, 70 to 127 thousand lines, 2008 [129]",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Impact analysis of database schema changes",
                    "url": "https://consensus.app/papers/details/7b5abc98a7db5d60881c471851ec9c1b/?utm_source=claude_desktop",
                    "authors": "Andy Maule et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What did developers prefer, and what did they get?": [
        {
            "area": "databases",
            "claimId": "databases-115",
            "claim": "Developers of database applications prefer to prevent concurrency bugs rather than live with them, and fix real ones with ad hoc solutions that are complicated and often not fully correct, because the engine gives them little support",
            "grade": "moderate",
            "boundary": "93 real-world concurrency bugs in database applications running under weaker isolation [123]. Application-side; which level a workload needs stays with system design",
            "role": "key",
            "sources": [
                {
                    "n": 123,
                    "title": "Developer's Responsibility or Database's Responsibility? Rethinking Concurrency Control in Databases",
                    "url": "https://consensus.app/papers/details/4ba662dae0335724b01a8b765249eb9d/?utm_source=claude_desktop",
                    "authors": "Chao-Wei Cheng et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did diagnosing and removing such deadlocks buy?": [
        {
            "area": "databases",
            "claimId": "databases-19",
            "claim": "Removing eighteen deadlocks found in two ORM-based e-commerce applications improved throughput by up to 39.5x",
            "grade": "moderate",
            "boundary": "Two open-source Java e-commerce applications (Broadleaf, Shopizer); the 39.5x is the larger of the two",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Database Deadlock Diagnosis for Large-Scale ORM-Based Web Applications",
                    "url": "https://consensus.app/papers/details/f0fdc4c7562a5eaf9a2eb930fe625aec/?utm_source=claude_desktop",
                    "authors": "Zhiyuan Dong et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did disk-resident measurement show?": [
        {
            "area": "databases",
            "claimId": "databases-90",
            "claim": "On a disk-resident MVCC engine, a single long-running query can collapse transactional throughput under existing commit protocols",
            "grade": "moderate",
            "boundary": "Out-of-memory (disk-resident) MVCC engines with existing commit protocols, measured before the paper's own techniques",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Scalable and Robust Snapshot Isolation for High-Performance Storage Engines",
                    "url": "https://consensus.app/papers/details/f05fbce12cfc5c409908a6bf57070c2e/?utm_source=claude_desktop",
                    "authors": "Adnan Alhomssi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did eager version pruning change?": [
        {
            "area": "databases",
            "claimId": "databases-129",
            "claim": "In hybrid transactional and analytical workloads the reclamation of old row versions often becomes the bottleneck: under long-running queries the version count grows and slows the whole system, and background cleaning leaves the engine vulnerable to spikes",
            "grade": "moderate",
            "boundary": "An in-memory MVCC engine under HTAP and TPC-C [136]; the same mechanism on disk is [26] and [91]",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "Scalable Garbage Collection for In-Memory MVCC Systems",
                    "url": "https://consensus.app/papers/details/007c263c600e5adc94b3ce0092c4c829/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did enhanced error messages measurably speed up?": [
        {
            "area": "databases",
            "claimId": "databases-108",
            "claim": "Enhanced SQL error messages let query writers fix errors faster than PostgreSQL's messages do, and the general qualities of a good error message do not by themselves predict SQL fixing success",
            "grade": "moderate",
            "boundary": "A controlled comparison against PostgreSQL messages [114]; 128 messages from eight engines and 4,796 queries from 311 participants under regression analysis [115]",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Enhanced SQL error messages facilitate faster error fixing",
                    "url": "https://consensus.app/papers/details/4b140dbbc3f75112ac5f5a370ca64fe8/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus et al.",
                    "year": 2025
                },
                {
                    "n": 115,
                    "title": "Framework for SQL Error Message Design: A Data-Driven Approach",
                    "url": "https://consensus.app/papers/details/3f10830ef22752d2b5ed6314d848c5c0/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did equivalent-schema construction find in six engines?": [
        {
            "area": "databases",
            "claimId": "databases-93",
            "claim": "Complex DDL sequences expose schema-related logic bugs in production engines: 34 across six relational engines, 29 previously unknown, where the same schema built two ways answered the same query differently",
            "grade": "moderate",
            "boundary": "Six widely used relational engines under generated DDL sequences, with nine bugs fixed at publication [95]",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Detecting Schema-Related Logic Bugs in Relational DBMSs via Equivalent Database Construction",
                    "url": "https://consensus.app/papers/details/fd52e21f5f1f51c99376d9066879963c/?utm_source=claude_desktop",
                    "authors": "Jiansen Song et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-94",
            "claim": "A migration that ran without an error left the schema the engine reports",
            "grade": "folklore",
            "boundary": "[95] found 34 engine bugs where a DDL sequence produced a schema that answered queries wrongly, and [66] showed common schema changes corrupting a distributed store when servers ran two versions apart",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did equivalent-schema testing expose in engines?": [
        {
            "area": "databases",
            "claimId": "databases-93",
            "claim": "Complex DDL sequences expose schema-related logic bugs in production engines: 34 across six relational engines, 29 previously unknown, where the same schema built two ways answered the same query differently",
            "grade": "moderate",
            "boundary": "Six widely used relational engines under generated DDL sequences, with nine bugs fixed at publication [95]",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Detecting Schema-Related Logic Bugs in Relational DBMSs via Equivalent Database Construction",
                    "url": "https://consensus.app/papers/details/fd52e21f5f1f51c99376d9066879963c/?utm_source=claude_desktop",
                    "authors": "Jiansen Song et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-94",
            "claim": "A migration that ran without an error left the schema the engine reports",
            "grade": "folklore",
            "boundary": "[95] found 34 engine bugs where a DDL sequence produced a schema that answered queries wrongly, and [66] showed common schema changes corrupting a distributed store when servers ran two versions apart",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did equivalent-schema testing show can cause this?": [
        {
            "area": "databases",
            "claimId": "databases-93",
            "claim": "Complex DDL sequences expose schema-related logic bugs in production engines: 34 across six relational engines, 29 previously unknown, where the same schema built two ways answered the same query differently",
            "grade": "moderate",
            "boundary": "Six widely used relational engines under generated DDL sequences, with nine bugs fixed at publication [95]",
            "role": "key",
            "sources": [
                {
                    "n": 95,
                    "title": "Detecting Schema-Related Logic Bugs in Relational DBMSs via Equivalent Database Construction",
                    "url": "https://consensus.app/papers/details/fd52e21f5f1f51c99376d9066879963c/?utm_source=claude_desktop",
                    "authors": "Jiansen Song et al.",
                    "year": 2025
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-94",
            "claim": "A migration that ran without an error left the schema the engine reports",
            "grade": "folklore",
            "boundary": "[95] found 34 engine bugs where a DDL sequence produced a schema that answered queries wrongly, and [66] showed common schema changes corrupting a distributed store when servers ran two versions apart",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did exhaustive enumeration deliver despite bad estimates?": [
        {
            "area": "databases",
            "claimId": "databases-03",
            "claim": "Exhaustive plan enumeration improves query performance even when the cardinality estimates feeding it are wrong",
            "grade": "moderate",
            "boundary": "Main-memory, JOB. Exhaustive dynamic programming against heuristics; the gain is despite, not because of, the estimates",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did exhaustive enumeration still deliver?": [
        {
            "area": "databases",
            "claimId": "databases-03",
            "claim": "Exhaustive plan enumeration improves query performance even when the cardinality estimates feeding it are wrong",
            "grade": "moderate",
            "boundary": "Main-memory, JOB. Exhaustive dynamic programming against heuristics; the gain is despite, not because of, the estimates",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did exhaustive search still deliver on JOB?": [
        {
            "area": "databases",
            "claimId": "databases-03",
            "claim": "Exhaustive plan enumeration improves query performance even when the cardinality estimates feeding it are wrong",
            "grade": "moderate",
            "boundary": "Main-memory, JOB. Exhaustive dynamic programming against heuristics; the gain is despite, not because of, the estimates",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did fragmentation cost before OPTIMIZE TABLE?": [
        {
            "area": "databases",
            "claimId": "databases-98",
            "claim": "Fragmentation of an InnoDB table after heavy deletes, updates and out-of-order inserts slowed reads 2.5 to 3.5 times and writes 2 to 3 times, and OPTIMIZE TABLE restored 95 to 98 percent of the original performance",
            "grade": "moderate",
            "boundary": "MySQL 8.0 in Docker, one 500,000-row table, sysbench, zero citations. One measurement on one engine",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Investigation of Data Fragmentation Impact on Read/Write Performance and Methods for Its Elimination in MySQL (InnoDB)",
                    "url": "https://consensus.app/papers/details/7e59b55f1bd45109858c071ff611a563/?utm_source=claude_desktop",
                    "authors": "Sergey Cherkasov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did fragmentation cost before the rebuild?": [
        {
            "area": "databases",
            "claimId": "databases-98",
            "claim": "Fragmentation of an InnoDB table after heavy deletes, updates and out-of-order inserts slowed reads 2.5 to 3.5 times and writes 2 to 3 times, and OPTIMIZE TABLE restored 95 to 98 percent of the original performance",
            "grade": "moderate",
            "boundary": "MySQL 8.0 in Docker, one 500,000-row table, sysbench, zero citations. One measurement on one engine",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Investigation of Data Fragmentation Impact on Read/Write Performance and Methods for Its Elimination in MySQL (InnoDB)",
                    "url": "https://consensus.app/papers/details/7e59b55f1bd45109858c071ff611a563/?utm_source=claude_desktop",
                    "authors": "Sergey Cherkasov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did injecting torn writes find?": [
        {
            "area": "databases",
            "claimId": "databases-39",
            "claim": "Injecting lost and torn writes reproduces known durability bugs and finds new ones in PostgreSQL, etcd, ZooKeeper, Redis and LevelDB",
            "grade": "moderate",
            "boundary": "Seven systems under lost and torn write injection on a simulated POSIX file system",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "When Amnesia Strikes: Understanding and Reproducing Data Loss Bugs with Fault Injection",
                    "url": "https://consensus.app/papers/details/0e99ed0d1a8353ebb52415d2bb1d4fb9/?utm_source=claude_desktop",
                    "authors": "Maria Ramos et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did insert measurements favour?": [
        {
            "area": "databases",
            "claimId": "databases-97",
            "claim": "Auto-increment keys insert faster and store smaller than UUID keys, the speed gap is small on PostgreSQL, and a random-ordered key wins only when the working set exceeds memory and the pages touched can be bounded",
            "grade": "moderate",
            "boundary": "Two zero-citation studies: a CSV bulk-load comparison on PostgreSQL and MongoDB [98] and a B+-tree write analysis of GUID against IDENTITY ordering [99]. The direction transfers; the numbers do not",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Pengujian Perfoma UUID Sebagai Primary Key Pada Database PostgreSQL Dan MongoDB",
                    "url": "https://consensus.app/papers/details/0d4f52d8dee1512782ade784d196b7f0/?utm_source=claude_desktop",
                    "authors": "Muhamad Kamal Shamlan et al.",
                    "year": 2025
                },
                {
                    "n": 99,
                    "title": "Performance analysis of write operations in identity and UUID ordered tables",
                    "url": "https://consensus.app/papers/details/70b12c92594255d0ac7d5d0708f788af/?utm_source=claude_desktop",
                    "authors": "Maciej Penar",
                    "year": 2020
                }
            ]
        }
    ],
    "What did lazy migration cost in throughput under TPC-C?": [
        {
            "area": "databases",
            "claimId": "databases-61",
            "claim": "Migrating data lazily on access lets a backwards-incompatible schema migration proceed with near-invisible impact on transaction throughput and latency",
            "grade": "moderate",
            "boundary": "BullFrog as a PostgreSQL extension under TPC-C with migrations [67]; Tesseract on a 40-core server [87]. Research prototypes",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "BullFrog: Online Schema Evolution via Lazy Evaluation",
                    "url": "https://consensus.app/papers/details/11d8d035edd65a3fabddcf76ec9fc284/?utm_source=claude_desktop",
                    "authors": "Souvik Bhattacherjee et al.",
                    "year": 2021
                },
                {
                    "n": 87,
                    "title": "Online Schema Evolution is (almost) Free for Snapshot Databases",
                    "url": "https://consensus.app/papers/details/35960972b32754d59da99762ae0f2a39/?utm_source=claude_desktop",
                    "authors": "Tianxun Hu et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did leaving free page space measurably do?": [
        {
            "area": "databases",
            "claimId": "databases-130",
            "claim": "Frequent updates to the same rows in PostgreSQL create dead tuples and vacuum overhead, and leaving room in each page for heap-only-tuple updates reduces both read and write latency for high-update workloads",
            "grade": "moderate",
            "boundary": "One tuning study of fillfactor and HOT updates on PostgreSQL, five citations, in a low-profile venue [137]. The mechanism is the engine's documented one; the measurement is thin",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Reducing postgreSQL read and write latencies through optimized fillfactor and hot percentages for high-update applications",
                    "url": "https://consensus.app/papers/details/19b0bcb9b33b5ad69820a1ddc06b1446/?utm_source=claude_desktop",
                    "authors": "Murali Natti",
                    "year": 2023
                }
            ]
        }
    ],
    "What did leaving free space in each page buy?": [
        {
            "area": "databases",
            "claimId": "databases-130",
            "claim": "Frequent updates to the same rows in PostgreSQL create dead tuples and vacuum overhead, and leaving room in each page for heap-only-tuple updates reduces both read and write latency for high-update workloads",
            "grade": "moderate",
            "boundary": "One tuning study of fillfactor and HOT updates on PostgreSQL, five citations, in a low-profile venue [137]. The mechanism is the engine's documented one; the measurement is thin",
            "role": "key",
            "sources": [
                {
                    "n": 137,
                    "title": "Reducing postgreSQL read and write latencies through optimized fillfactor and hot percentages for high-update applications",
                    "url": "https://consensus.app/papers/details/19b0bcb9b33b5ad69820a1ddc06b1446/?utm_source=claude_desktop",
                    "authors": "Murali Natti",
                    "year": 2023
                }
            ]
        }
    ],
    "What did measurement find LSM stores doing?": [
        {
            "area": "databases",
            "claimId": "databases-66",
            "claim": "LSM-based engines suffer write stalls and large performance variance from the mismatch between fast in-memory writes and slow background I/O",
            "grade": "moderate",
            "boundary": "Apache AsterixDB with a two-phase experimental method; various LSM designs and merge schedulers",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "On Performance Stability in LSM-based Storage Systems",
                    "url": "https://consensus.app/papers/details/4bf9ebd4b5c15fca9e68bcd3d42051ff/?utm_source=claude_desktop",
                    "authors": "Chen Luo et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did measurement show transactional throughput doing?": [
        {
            "area": "databases",
            "claimId": "databases-90",
            "claim": "On a disk-resident MVCC engine, a single long-running query can collapse transactional throughput under existing commit protocols",
            "grade": "moderate",
            "boundary": "Out-of-memory (disk-resident) MVCC engines with existing commit protocols, measured before the paper's own techniques",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Scalable and Robust Snapshot Isolation for High-Performance Storage Engines",
                    "url": "https://consensus.app/papers/details/f05fbce12cfc5c409908a6bf57070c2e/?utm_source=claude_desktop",
                    "authors": "Adnan Alhomssi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did measuring a real dataset show?": [
        {
            "area": "databases",
            "claimId": "databases-44",
            "claim": "Normalising a real dataset from 1NF to 2NF cut disk size by 10 percent, raised throughput fourfold and cut energy per transaction by 74 percent; further normalisation to 4NF gained little",
            "grade": "moderate",
            "boundary": "The IMDb dataset on PostgreSQL, one case, arXiv. The 1NF to 2NF step carries the whole gain",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "On the effects of logical database design on database size, query complexity, query performance, and energy consumption",
                    "url": "https://consensus.app/papers/details/38dcabb987115f01ba5793f02b023dc1/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus",
                    "year": 2025
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-77",
            "claim": "Denormalising a schema always makes reads faster",
            "grade": "folklore",
            "boundary": "The stated reason for most denormalisation. [47], [48] and [49] each measured the redundancy penalty outrunning the join saving; only [50] found the belief holding, and it did not report the buffer-pool boundary",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did measuring pool sizes show?": [
        {
            "area": "databases",
            "claimId": "databases-72",
            "claim": "A small connection pool beats a large one: five connections an instance gave the best latency in a three-instance service, and a pooler in front of PostgreSQL cut host CPU by 15 percent and memory by 25 to 50 percent",
            "grade": "moderate",
            "boundary": "One roles-and-permissions microservice at one to ten connections [84] and PgBouncer on a virtual machine under load [85]. Both low-citation; the direction, not the numbers, is what transfers",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Database Connection Pool in Microservice Architecture",
                    "url": "https://consensus.app/papers/details/47e0d788e35e5f638b93caa594c725db/?utm_source=claude_desktop",
                    "authors": "Nur Ayuni Nor Sobri et al.",
                    "year": 2022
                },
                {
                    "n": 85,
                    "title": "Evaluation of connection pool PgBouncer efficiency for optimizing relational database computing resources",
                    "url": "https://consensus.app/papers/details/af1fc17522df57eb98bf01667b1edeb7/?utm_source=claude_desktop",
                    "authors": "A. S. Boronnikov et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-86",
            "claim": "A bigger connection pool gives more throughput",
            "grade": "folklore",
            "boundary": "[84] found five connections an instance best, and [82] found the right pool size changes with the hardware and can be an over-allocation",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did measuring raw SQL find?": [
        {
            "area": "databases",
            "claimId": "databases-49",
            "claim": "Foreign key constraints have a negligible effect on raw SQL query performance, within experimental variance",
            "grade": "moderate",
            "boundary": "One experimental system on SQLAlchemy and three queries, zero citations. Raw SQL only; the ORM path showed N+1 costs unrelated to the constraints",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "INTELLIGENT ANALYSIS OF PERFORMANCE RESULTS BASED ON OBJECT-RELATIONAL MAPPING STRATEGIES AND FOREIGN KEY CONSTRAINTS IN SQL DATABASES",
                    "url": "https://consensus.app/papers/details/b0df89a8b6b75f65b47bc7d1cedeaae4/?utm_source=claude_desktop",
                    "authors": "Oleksandra Rybak et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did mining raw-SQL applications find?": [
        {
            "area": "databases",
            "claimId": "databases-14",
            "claim": "The literature catalogues 24 known database-access performance anti-patterns, and applications using raw SQL interfaces exhibit ten more that ORM-focused studies missed",
            "grade": "moderate",
            "boundary": "A literature survey plus bugs mined from applications using language-provided SQL interfaces (JDBC and the like)",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Database-Access Performance Antipatterns in Database-Backed Web Applications",
                    "url": "https://consensus.app/papers/details/9040ac72b3175022afd6d56bcf6d16e2/?utm_source=claude_desktop",
                    "authors": "Shudi Shao et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did mining such applications add to the catalogue?": [
        {
            "area": "databases",
            "claimId": "databases-14",
            "claim": "The literature catalogues 24 known database-access performance anti-patterns, and applications using raw SQL interfaces exhibit ten more that ORM-focused studies missed",
            "grade": "moderate",
            "boundary": "A literature survey plus bugs mined from applications using language-provided SQL interfaces (JDBC and the like)",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Database-Access Performance Antipatterns in Database-Backed Web Applications",
                    "url": "https://consensus.app/papers/details/9040ac72b3175022afd6d56bcf6d16e2/?utm_source=claude_desktop",
                    "authors": "Shudi Shao et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did most of them report?": [
        {
            "area": "databases",
            "claimId": "databases-15",
            "claim": "Database practitioners report difficulty tuning ORM tools and distrust of their effectiveness, and ORM-generated queries measure worse than hand-written SQL on a benchmark",
            "grade": "moderate",
            "boundary": "A practitioner survey and one benchmark comparison [17]; [55] is one experimental system on SQLAlchemy with zero citations",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Investigating the Effects of Object-Relational Impedance Mismatch on the Efficiency of Object-Relational Mapping Frameworks",
                    "url": "https://consensus.app/papers/details/160fd700adcb502f85da02361c7d547e/?utm_source=claude_desktop",
                    "authors": "Derek Colley et al.",
                    "year": 2020
                },
                {
                    "n": 55,
                    "title": "INTELLIGENT ANALYSIS OF PERFORMANCE RESULTS BASED ON OBJECT-RELATIONAL MAPPING STRATEGIES AND FOREIGN KEY CONSTRAINTS IN SQL DATABASES",
                    "url": "https://consensus.app/papers/details/b0df89a8b6b75f65b47bc7d1cedeaae4/?utm_source=claude_desktop",
                    "authors": "Oleksandra Rybak et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did moving four learned indexes to disk show?": [
        {
            "area": "databases",
            "claimId": "databases-58",
            "claim": "On disk, the B+-tree performs well across workload types and datasets, and a learned index beats it only on a specific workload",
            "grade": "moderate",
            "boundary": "Four learned indexes against the B+-tree on disk, across workload types and datasets, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Updatable Learned Indexes Meet Disk-Resident DBMS - From Evaluations to Design Choices",
                    "url": "https://consensus.app/papers/details/b56531121aec5c5d977dca60d1b5c96f/?utm_source=claude_desktop",
                    "authors": "Hai Lan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did mutation analysis of 34 schemas find?": [
        {
            "area": "databases",
            "claimId": "databases-95",
            "claim": "Tests for a schema's integrity constraints kill from 12 percent of seeded constraint faults under the simplest coverage criterion to 96 percent under the most advanced, and little work tests constraints at all despite industry advice",
            "grade": "moderate",
            "boundary": "HyperSQL, PostgreSQL and SQLite over 34 schemas via mutation analysis; vendors interpret the SQL standard differently, so the criteria account for engine semantics [96][97]; [106] names the flaw kinds: incomplete primary keys, wrong foreign keys, omitted NOT NULL",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "The Effectiveness of Test Coverage Criteria for Relational Database Schema Integrity Constraints",
                    "url": "https://consensus.app/papers/details/ca49f1167da55242bc5a358681e9eb32/?utm_source=claude_desktop",
                    "authors": "Phil McMinn et al.",
                    "year": 2015
                },
                {
                    "n": 97,
                    "title": "Automatic Detection and Removal of Ineffective Mutants for the Mutation Analysis of Relational Database Schemas",
                    "url": "https://consensus.app/papers/details/14092413b6685ca2ac9a8bead6521774/?utm_source=claude_desktop",
                    "authors": "Phil McMinn et al.",
                    "year": 2019
                },
                {
                    "n": 106,
                    "title": "Search-Based Testing of Relational Schema Integrity Constraints Across Multiple Database Management Systems",
                    "url": "https://consensus.app/papers/details/7df137de77145fcaa56f85ce326e7606/?utm_source=claude_desktop",
                    "authors": "Gregory M. Kapfhammer et al.",
                    "year": 2013
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-96",
            "claim": "A declared constraint needs no test, because the engine enforces it",
            "grade": "folklore",
            "boundary": "The engine enforces the constraint that was written. [96] shows written constraints carry faults that only the advanced coverage criteria find, and [97] found tests for 27 of 34 schemas killing fewer than all non-equivalent mutants",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did on-disk comparisons show the B+-tree doing?": [
        {
            "area": "databases",
            "claimId": "databases-58",
            "claim": "On disk, the B+-tree performs well across workload types and datasets, and a learned index beats it only on a specific workload",
            "grade": "moderate",
            "boundary": "Four learned indexes against the B+-tree on disk, across workload types and datasets, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Updatable Learned Indexes Meet Disk-Resident DBMS - From Evaluations to Design Choices",
                    "url": "https://consensus.app/papers/details/b56531121aec5c5d977dca60d1b5c96f/?utm_source=claude_desktop",
                    "authors": "Hai Lan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did OPTIMIZE TABLE restore?": [
        {
            "area": "databases",
            "claimId": "databases-98",
            "claim": "Fragmentation of an InnoDB table after heavy deletes, updates and out-of-order inserts slowed reads 2.5 to 3.5 times and writes 2 to 3 times, and OPTIMIZE TABLE restored 95 to 98 percent of the original performance",
            "grade": "moderate",
            "boundary": "MySQL 8.0 in Docker, one 500,000-row table, sysbench, zero citations. One measurement on one engine",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Investigation of Data Fragmentation Impact on Read/Write Performance and Methods for Its Elimination in MySQL (InnoDB)",
                    "url": "https://consensus.app/papers/details/7e59b55f1bd45109858c071ff611a563/?utm_source=claude_desktop",
                    "authors": "Sergey Cherkasov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did per-instance tuning find?": [
        {
            "area": "databases",
            "claimId": "databases-73",
            "claim": "Buffer-pool memory is the usual bottleneck of a cloud OLTP instance, and tuning it per instance cut memory 17 percent across 10,000 production instances without breaching response-time limits",
            "grade": "moderate",
            "boundary": "Over 10,000 OLTP cloud instances at one provider; buffer pool is the memory bottleneck there",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "iBTune: Individualized Buffer Tuning for Large-scale Cloud Databases",
                    "url": "https://consensus.app/papers/details/81437a90fbef5cdd9a06b9982ee9592b/?utm_source=claude_desktop",
                    "authors": "Jian Tan et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did per-instance tuning save in production?": [
        {
            "area": "databases",
            "claimId": "databases-73",
            "claim": "Buffer-pool memory is the usual bottleneck of a cloud OLTP instance, and tuning it per instance cut memory 17 percent across 10,000 production instances without breaching response-time limits",
            "grade": "moderate",
            "boundary": "Over 10,000 OLTP cloud instances at one provider; buffer pool is the memory bottleneck there",
            "role": "key",
            "sources": [
                {
                    "n": 86,
                    "title": "iBTune: Individualized Buffer Tuning for Large-scale Cloud Databases",
                    "url": "https://consensus.app/papers/details/81437a90fbef5cdd9a06b9982ee9592b/?utm_source=claude_desktop",
                    "authors": "Jian Tan et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did PostgreSQL do with such wide rows under TPC-H?": [
        {
            "area": "databases",
            "claimId": "databases-45",
            "claim": "Full denormalisation degraded PostgreSQL read performance by 1.95x to 2.91x on TPC-H queries, because wider rows cut page density and multiplied block reads, while composite indexes on the normalised schema matched or beat both",
            "grade": "moderate",
            "boundary": "PostgreSQL 15 row store, six TPC-H queries, scale factors 0.1 to 5, default 4MB work_mem. The wider table exceeded the shared buffer pool",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Read Fast, Write Carefully: Empirical Evidence on the Performance Trade-Offs of Denormalization in PostgreSQL under TPC-H Workloads",
                    "url": "https://consensus.app/papers/details/8a699cf6241c5817a154f59a96051e9c/?utm_source=claude_desktop",
                    "authors": "L. Mendonça et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did PostgreSQL measurements show reads doing?": [
        {
            "area": "databases",
            "claimId": "databases-45",
            "claim": "Full denormalisation degraded PostgreSQL read performance by 1.95x to 2.91x on TPC-H queries, because wider rows cut page density and multiplied block reads, while composite indexes on the normalised schema matched or beat both",
            "grade": "moderate",
            "boundary": "PostgreSQL 15 row store, six TPC-H queries, scale factors 0.1 to 5, default 4MB work_mem. The wider table exceeded the shared buffer pool",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Read Fast, Write Carefully: Empirical Evidence on the Performance Trade-Offs of Denormalization in PostgreSQL under TPC-H Workloads",
                    "url": "https://consensus.app/papers/details/8a699cf6241c5817a154f59a96051e9c/?utm_source=claude_desktop",
                    "authors": "L. Mendonça et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-77",
            "claim": "Denormalising a schema always makes reads faster",
            "grade": "folklore",
            "boundary": "The stated reason for most denormalisation. [47], [48] and [49] each measured the redundancy penalty outrunning the join saving; only [50] found the belief holding, and it did not report the buffer-pool boundary",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did power-fault testing find in every engine tested?": [
        {
            "area": "databases",
            "claimId": "databases-36",
            "claim": "All eight widely used databases tested exhibited ACID violations under simulated power faults, and data loss was reproducibly induced in the commercial ones",
            "grade": "moderate",
            "boundary": "Eight databases in 2014 under simulated power faults, including open-source key-value stores and commercial OLTP servers. Versions are a decade old",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Torturing Databases for Fun and Profit",
                    "url": "https://consensus.app/papers/details/c63a9f86e872559e882b5ace99a5fb97/?utm_source=claude_desktop",
                    "authors": "Mai Zheng et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did power-fault testing of commercial engines do?": [
        {
            "area": "databases",
            "claimId": "databases-36",
            "claim": "All eight widely used databases tested exhibited ACID violations under simulated power faults, and data loss was reproducibly induced in the commercial ones",
            "grade": "moderate",
            "boundary": "Eight databases in 2014 under simulated power faults, including open-source key-value stores and commercial OLTP servers. Versions are a decade old",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Torturing Databases for Fun and Profit",
                    "url": "https://consensus.app/papers/details/c63a9f86e872559e882b5ace99a5fb97/?utm_source=claude_desktop",
                    "authors": "Mai Zheng et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did power-fault testing of eight engines show?": [
        {
            "area": "databases",
            "claimId": "databases-36",
            "claim": "All eight widely used databases tested exhibited ACID violations under simulated power faults, and data loss was reproducibly induced in the commercial ones",
            "grade": "moderate",
            "boundary": "Eight databases in 2014 under simulated power faults, including open-source key-value stores and commercial OLTP servers. Versions are a decade old",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Torturing Databases for Fun and Profit",
                    "url": "https://consensus.app/papers/details/c63a9f86e872559e882b5ace99a5fb97/?utm_source=claude_desktop",
                    "authors": "Mai Zheng et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did power-fault testing show in eight engines?": [
        {
            "area": "databases",
            "claimId": "databases-36",
            "claim": "All eight widely used databases tested exhibited ACID violations under simulated power faults, and data loss was reproducibly induced in the commercial ones",
            "grade": "moderate",
            "boundary": "Eight databases in 2014 under simulated power faults, including open-source key-value stores and commercial OLTP servers. Versions are a decade old",
            "role": "key",
            "sources": [
                {
                    "n": 40,
                    "title": "Torturing Databases for Fun and Profit",
                    "url": "https://consensus.app/papers/details/c63a9f86e872559e882b5ace99a5fb97/?utm_source=claude_desktop",
                    "authors": "Mai Zheng et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did ranking by q-error actually measure?": [
        {
            "area": "databases",
            "claimId": "databases-05",
            "claim": "If estimation error is bounded by a factor q, the chosen plan costs at most q to the fourth power more than the optimal plan",
            "grade": "moderate",
            "boundary": "A proven bound on plan cost, not a measurement of typical plans; the q-error must be bounded for it to apply",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Preventing Bad Plans by Bounding the Impact of Cardinality Estimation Errors",
                    "url": "https://consensus.app/papers/details/722b4f8d62515580bfe96188e8e4b2a9/?utm_source=claude_desktop",
                    "authors": "G. Moerkotte et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What did raw SQL timings show?": [
        {
            "area": "databases",
            "claimId": "databases-49",
            "claim": "Foreign key constraints have a negligible effect on raw SQL query performance, within experimental variance",
            "grade": "moderate",
            "boundary": "One experimental system on SQLAlchemy and three queries, zero citations. Raw SQL only; the ORM path showed N+1 costs unrelated to the constraints",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "INTELLIGENT ANALYSIS OF PERFORMANCE RESULTS BASED ON OBJECT-RELATIONAL MAPPING STRATEGIES AND FOREIGN KEY CONSTRAINTS IN SQL DATABASES",
                    "url": "https://consensus.app/papers/details/b0df89a8b6b75f65b47bc7d1cedeaae4/?utm_source=claude_desktop",
                    "authors": "Oleksandra Rybak et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did redesigned error messages measurably change?": [
        {
            "area": "databases",
            "claimId": "databases-108",
            "claim": "Enhanced SQL error messages let query writers fix errors faster than PostgreSQL's messages do, and the general qualities of a good error message do not by themselves predict SQL fixing success",
            "grade": "moderate",
            "boundary": "A controlled comparison against PostgreSQL messages [114]; 128 messages from eight engines and 4,796 queries from 311 participants under regression analysis [115]",
            "role": "key",
            "sources": [
                {
                    "n": 114,
                    "title": "Enhanced SQL error messages facilitate faster error fixing",
                    "url": "https://consensus.app/papers/details/4b140dbbc3f75112ac5f5a370ca64fe8/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus et al.",
                    "year": 2025
                },
                {
                    "n": 115,
                    "title": "Framework for SQL Error Message Design: A Data-Driven Approach",
                    "url": "https://consensus.app/papers/details/3f10830ef22752d2b5ed6314d848c5c0/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did removing them do to throughput?": [
        {
            "area": "databases",
            "claimId": "databases-19",
            "claim": "Removing eighteen deadlocks found in two ORM-based e-commerce applications improved throughput by up to 39.5x",
            "grade": "moderate",
            "boundary": "Two open-source Java e-commerce applications (Broadleaf, Shopizer); the 39.5x is the larger of the two",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Database Deadlock Diagnosis for Large-Scale ORM-Based Web Applications",
                    "url": "https://consensus.app/papers/details/f0fdc4c7562a5eaf9a2eb930fe625aec/?utm_source=claude_desktop",
                    "authors": "Zhiyuan Dong et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did reordering measure on such transactions?": [
        {
            "area": "databases",
            "claimId": "databases-111",
            "claim": "Issuing the contentious queries of a transaction as late as possible, by reordering the application code, raised transaction throughput by up to 6.53 times and cut latency by up to 85 percent",
            "grade": "moderate",
            "boundary": "A query-aware compiler on transaction benchmarks under lock-based concurrency control [118]. The gain depends on how much of the transaction is contentious",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Leveraging Lock Contention to Improve OLTP Application Performance",
                    "url": "https://consensus.app/papers/details/1d858798bd1953848736d0036eb3968b/?utm_source=claude_desktop",
                    "authors": "Cong Yan et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did reordering the hot access buy in benchmarks?": [
        {
            "area": "databases",
            "claimId": "databases-111",
            "claim": "Issuing the contentious queries of a transaction as late as possible, by reordering the application code, raised transaction throughput by up to 6.53 times and cut latency by up to 85 percent",
            "grade": "moderate",
            "boundary": "A query-aware compiler on transaction benchmarks under lock-based concurrency control [118]. The gain depends on how much of the transaction is contentious",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Leveraging Lock Contention to Improve OLTP Application Performance",
                    "url": "https://consensus.app/papers/details/1d858798bd1953848736d0036eb3968b/?utm_source=claude_desktop",
                    "authors": "Cong Yan et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did resolving queries against the current schema achieve?": [
        {
            "area": "databases",
            "claimId": "databases-125",
            "claim": "Queries written without a FROM clause and resolved against the current schema at runtime cut the code modifications a structural schema change requires, with a success rate above 95 percent in supervised configurations",
            "grade": "moderate",
            "boundary": "One popular open-source project with many structural schema changes, one research prototype [141]",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "LESSQL: Dealing with Database Schema Changes in Continuous Deployment",
                    "url": "https://consensus.app/papers/details/bcc84f9ed6f552f19f5532365a43b583/?utm_source=claude_desktop",
                    "authors": "Ariel Afonso et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did SERIALIZABLE beat on such workloads?": [
        {
            "area": "databases",
            "claimId": "databases-88",
            "claim": "PostgreSQL's serializable isolation, built on serializable snapshot isolation, performs only slightly below snapshot isolation and significantly beats two-phase locking on read-intensive workloads",
            "grade": "moderate",
            "boundary": "PostgreSQL 9.1 on several benchmarks [88]; the algorithm's original implementation on a relational engine [89]. Read-intensive workloads show the largest advantage over two-phase locking",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Serializable Snapshot Isolation in PostgreSQL",
                    "url": "https://consensus.app/papers/details/ddcc144157f2502f870bc20ec31f0fd0/?utm_source=claude_desktop",
                    "authors": "Dan R. K. Ports et al.",
                    "year": 2012
                },
                {
                    "n": 89,
                    "title": "Serializable isolation for snapshot databases",
                    "url": "https://consensus.app/papers/details/992c6cb6360555b98667510cf98f61fa/?utm_source=claude_desktop",
                    "authors": "Michael J. Cahill et al.",
                    "year": 2009
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-80",
            "claim": "Serializable isolation is too slow to use in production",
            "grade": "folklore",
            "boundary": "The reason engines default to weaker levels. [27] measures serializable execution on a main-memory engine at very little cost over snapshot isolation, and [88] measures PostgreSQL's on disk only slightly below it",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did several engines turn out to detect?": [
        {
            "area": "databases",
            "claimId": "databases-109",
            "claim": "Popular engines detect semantic errors and complications in a query during planning and yet often do not tell the user, so a query that runs is not a query that was checked",
            "grade": "moderate",
            "boundary": "A demonstration across several popular engines of what the planner detects and what it reports [116]",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Query Execution Plans and Semantic Errors: Usability and Educational Opportunities",
                    "url": "https://consensus.app/papers/details/38cca59eadc35a2f84c88f0162f529d0/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus",
                    "year": 2023
                }
            ]
        }
    ],
    "What did six engines do on the new devices?": [
        {
            "area": "databases",
            "claimId": "databases-68",
            "claim": "All six popular engines tested delivered less than expected on NVMe storage, because their I/O size, parallelism and sequentiality assumptions were tuned for older devices",
            "grade": "moderate",
            "boundary": "Six popular databases on NVMe SSDs via configuration tuning; 17 mismatches reported and 15 confirmed",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "When Database Meets New Storage Devices: Understanding and Exposing Performance Mismatches via Configurations",
                    "url": "https://consensus.app/papers/details/4e6ffcf1a9c35b9f9f5626f331ce066f/?utm_source=claude_desktop",
                    "authors": "Haochen He et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did six schema histories reveal?": [
        {
            "area": "databases",
            "claimId": "databases-42",
            "claim": "Foreign keys are scarce in open-source schemas, do not grow in step with tables, and were removed entirely from two projects' schemas",
            "grade": "moderate",
            "boundary": "Six open-source schema histories [46]; 221,171 schemas mined from GitHub SQL files [54]. Open source and public code, not enterprise",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Schema evolution and foreign keys: a study on usage, heartbeat of change and relationship of foreign keys to table activity",
                    "url": "https://consensus.app/papers/details/cc138aa5ddf85a4db87670fe4e93ab5b/?utm_source=claude_desktop",
                    "authors": "Panos Vassiliadis et al.",
                    "year": 2019
                },
                {
                    "n": 54,
                    "title": "SchemaPile: A Large Collection of Relational Database Schemas",
                    "url": "https://consensus.app/papers/details/ca686c77641f55629fee63d7eeb8f7bf/?utm_source=claude_desktop",
                    "authors": "Till Döhmen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did six schema histories show instead?": [
        {
            "area": "databases",
            "claimId": "databases-42",
            "claim": "Foreign keys are scarce in open-source schemas, do not grow in step with tables, and were removed entirely from two projects' schemas",
            "grade": "moderate",
            "boundary": "Six open-source schema histories [46]; 221,171 schemas mined from GitHub SQL files [54]. Open source and public code, not enterprise",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Schema evolution and foreign keys: a study on usage, heartbeat of change and relationship of foreign keys to table activity",
                    "url": "https://consensus.app/papers/details/cc138aa5ddf85a4db87670fe4e93ab5b/?utm_source=claude_desktop",
                    "authors": "Panos Vassiliadis et al.",
                    "year": 2019
                },
                {
                    "n": 54,
                    "title": "SchemaPile: A Large Collection of Relational Database Schemas",
                    "url": "https://consensus.app/papers/details/ca686c77641f55629fee63d7eeb8f7bf/?utm_source=claude_desktop",
                    "authors": "Till Döhmen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did six years of one system's changes show?": [
        {
            "area": "databases",
            "claimId": "databases-32",
            "claim": "Blocking schema-change operations were very common across 1,499 changes over six years in one industrial system, and not all of them caused observable downtime",
            "grade": "moderate",
            "boundary": "One Brazilian industrial system, 1,499 atomic changes over six years, zero citations. Whether a blocking operation caused downtime was inferred, not measured directly",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Assessing the Occurrence of Blocking Operations in Database Schema Evolution: A Case Study",
                    "url": "https://consensus.app/papers/details/cc1224dc92495a57bdcaa54649ef398f/?utm_source=claude_desktop",
                    "authors": "W. Lawrence et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-83",
            "claim": "A schema change is a one-line ALTER TABLE that is safe to run at any time",
            "grade": "folklore",
            "boundary": "[36] found blocking operations very common over six years of one system's changes, and [68] records synchronisation leaving data inaccessible for minutes or hours",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did small-pool measurements suggest?": [
        {
            "area": "databases",
            "claimId": "databases-72",
            "claim": "A small connection pool beats a large one: five connections an instance gave the best latency in a three-instance service, and a pooler in front of PostgreSQL cut host CPU by 15 percent and memory by 25 to 50 percent",
            "grade": "moderate",
            "boundary": "One roles-and-permissions microservice at one to ten connections [84] and PgBouncer on a virtual machine under load [85]. Both low-citation; the direction, not the numbers, is what transfers",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Database Connection Pool in Microservice Architecture",
                    "url": "https://consensus.app/papers/details/47e0d788e35e5f638b93caa594c725db/?utm_source=claude_desktop",
                    "authors": "Nur Ayuni Nor Sobri et al.",
                    "year": 2022
                },
                {
                    "n": 85,
                    "title": "Evaluation of connection pool PgBouncer efficiency for optimizing relational database computing resources",
                    "url": "https://consensus.app/papers/details/af1fc17522df57eb98bf01667b1edeb7/?utm_source=claude_desktop",
                    "authors": "A. S. Boronnikov et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-86",
            "claim": "A bigger connection pool gives more throughput",
            "grade": "folklore",
            "boundary": "[84] found five connections an instance best, and [82] found the right pool size changes with the hardware and can be an over-allocation",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did static impact analysis achieve?": [
        {
            "area": "databases",
            "claimId": "databases-121",
            "claim": "Static dataflow analysis can predict which application code a schema change affects with no false negatives and few false positives, in under two minutes over 62 versions of a commercial system with up to 101 tables and 568 stored procedures, but only with context-sensitive analysis",
            "grade": "moderate",
            "boundary": "One commercial content management system, 70 to 127 thousand lines, 2008 [129]",
            "role": "key",
            "sources": [
                {
                    "n": 129,
                    "title": "Impact analysis of database schema changes",
                    "url": "https://consensus.app/papers/details/7b5abc98a7db5d60881c471851ec9c1b/?utm_source=claude_desktop",
                    "authors": "Andy Maule et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What did ten applications' schemas show?": [
        {
            "area": "databases",
            "claimId": "databases-29",
            "claim": "Referential integrity constraints and stored procedures are rarely used in the open-source database applications studied",
            "grade": "moderate",
            "boundary": "The same ten open-source applications as [31]; [46] finds the same scarcity in six schema histories. Open source, not industry",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "An empirical analysis of the co-evolution of schema and code in database applications",
                    "url": "https://consensus.app/papers/details/41e28df521265f198216524b399afc00/?utm_source=claude_desktop",
                    "authors": "Dong Qiu et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What did ten document-store projects still carry?": [
        {
            "area": "databases",
            "claimId": "databases-51",
            "claim": "Application developers building on schema-free NoSQL stores still carry an implicit schema, and its design and evolution can be extracted from their code",
            "grade": "moderate",
            "boundary": "Ten Java projects using object-NoSQL mappers; the schema is inferred from code, not declared",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "An Empirical Study on the Design and Evolution of NoSQL Database Schemas",
                    "url": "https://consensus.app/papers/details/9c090aa6e4705239805f119a038fb16f/?utm_source=claude_desktop",
                    "authors": "Stefanie Scherzinger et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did ten open-source applications show?": [
        {
            "area": "databases",
            "claimId": "databases-27",
            "claim": "Schemas evolve frequently through an application's life, schema changes induce significant code changes, and 80 percent of the changes fall on 20 to 30 percent of the tables while about 40 percent of tables never change",
            "grade": "moderate",
            "boundary": "Ten large open-source database applications, 160K revisions, 2013",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "An empirical analysis of the co-evolution of schema and code in database applications",
                    "url": "https://consensus.app/papers/details/41e28df521265f198216524b399afc00/?utm_source=claude_desktop",
                    "authors": "Dong Qiu et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What did testing engines against fsync failure show?": [
        {
            "area": "databases",
            "claimId": "databases-35",
            "claim": "No widely used storage engine handles a failed fsync sufficiently: PostgreSQL, LMDB, LevelDB, SQLite and Redis can all lose or corrupt data, because the file system marks the pages clean",
            "grade": "moderate",
            "boundary": "ext4, XFS and Btrfs on Linux, and the engine versions current in 2020. Engines have since changed their fsync handling in response",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Can Applications Recover from fsync Failures?",
                    "url": "https://consensus.app/papers/details/d688672f86f256b78b1d4d411d0e0114/?utm_source=claude_desktop",
                    "authors": "Anthony Rebello et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-81",
            "claim": "A write that has returned from fsync is durable",
            "grade": "folklore",
            "boundary": "The contract every engine relies on. [39] finds no engine handles a failed fsync sufficiently, and [40] induced data loss in all eight engines tested under power faults",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did testing five engines show?": [
        {
            "area": "databases",
            "claimId": "databases-35",
            "claim": "No widely used storage engine handles a failed fsync sufficiently: PostgreSQL, LMDB, LevelDB, SQLite and Redis can all lose or corrupt data, because the file system marks the pages clean",
            "grade": "moderate",
            "boundary": "ext4, XFS and Btrfs on Linux, and the engine versions current in 2020. Engines have since changed their fsync handling in response",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Can Applications Recover from fsync Failures?",
                    "url": "https://consensus.app/papers/details/d688672f86f256b78b1d4d411d0e0114/?utm_source=claude_desktop",
                    "authors": "Anthony Rebello et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-81",
            "claim": "A write that has returned from fsync is durable",
            "grade": "folklore",
            "boundary": "The contract every engine relies on. [39] finds no engine handles a failed fsync sufficiently, and [40] induced data loss in all eight engines tested under power faults",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did that cost in throughput?": [
        {
            "area": "databases",
            "claimId": "databases-89",
            "claim": "Making an application serializable on a snapshot-isolation engine by adding conflicts costs from a few percent to 60 percent of throughput, depending on which conflicts are introduced and how much contention there is",
            "grade": "moderate",
            "boundary": "One open-source and one commercial engine, 2008, with application-level modifications rather than an engine change. The 60 percent is under high contention",
            "role": "key",
            "sources": [
                {
                    "n": 90,
                    "title": "The Cost of Serializability on Platforms That Use Snapshot Isolation",
                    "url": "https://consensus.app/papers/details/418b5b8fe3ca57039347831be6aa5586/?utm_source=claude_desktop",
                    "authors": "M. Alomari et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What did that last step buy in measurement?": [
        {
            "area": "databases",
            "claimId": "databases-44",
            "claim": "Normalising a real dataset from 1NF to 2NF cut disk size by 10 percent, raised throughput fourfold and cut energy per transaction by 74 percent; further normalisation to 4NF gained little",
            "grade": "moderate",
            "boundary": "The IMDb dataset on PostgreSQL, one case, arXiv. The 1NF to 2NF step carries the whole gain",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "On the effects of logical database design on database size, query complexity, query performance, and energy consumption",
                    "url": "https://consensus.app/papers/details/38dcabb987115f01ba5793f02b023dc1/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the 1986 simulation find about that storage?": [
        {
            "area": "databases",
            "claimId": "databases-26",
            "claim": "Multi-version algorithms improve concurrency despite the extra disk reads for old versions, and the cost of maintaining versions decides whether the benefit survives",
            "grade": "moderate",
            "boundary": "A 1986 simulation study; the qualitative result is what survives, not the numbers",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "The performance of multiversion concurrency control algorithms",
                    "url": "https://consensus.app/papers/details/f1fa9f353a145eb28bf5f4cfd18bcc01/?utm_source=claude_desktop",
                    "authors": "M. Carey et al.",
                    "year": 1986
                }
            ]
        }
    ],
    "What did the 1NF-to-2NF step measure?": [
        {
            "area": "databases",
            "claimId": "databases-44",
            "claim": "Normalising a real dataset from 1NF to 2NF cut disk size by 10 percent, raised throughput fourfold and cut energy per transaction by 74 percent; further normalisation to 4NF gained little",
            "grade": "moderate",
            "boundary": "The IMDb dataset on PostgreSQL, one case, arXiv. The 1NF to 2NF step carries the whole gain",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "On the effects of logical database design on database size, query complexity, query performance, and energy consumption",
                    "url": "https://consensus.app/papers/details/38dcabb987115f01ba5793f02b023dc1/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus",
                    "year": 2025
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-77",
            "claim": "Denormalising a schema always makes reads faster",
            "grade": "folklore",
            "boundary": "The stated reason for most denormalisation. [47], [48] and [49] each measured the redundancy penalty outrunning the join saving; only [50] found the belief holding, and it did not report the buffer-pool boundary",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the adversarial study demonstrate about them?": [
        {
            "area": "databases",
            "claimId": "databases-114",
            "claim": "Weak isolation and misused transactions in web applications are exploitable through their public APIs: 22 verified attacks across twelve e-commerce applications deployed on over two million sites corrupt inventory, over-spend gift cards and steal stock, and one such attack bankrupted a Bitcoin exchange",
            "grade": "moderate",
            "boundary": "Twelve self-hosted e-commerce applications in four languages, analysed from dynamic traces [122]. The exchange case is reported, not reproduced",
            "role": "key",
            "sources": [
                {
                    "n": 122,
                    "title": "ACIDRain: Concurrency-Related Attacks on Database-Backed Web Applications",
                    "url": "https://consensus.app/papers/details/5bb7347fee975e80ba61fe7dc3a3aaf2/?utm_source=claude_desktop",
                    "authors": "Todd Warszawski et al.",
                    "year": 2017
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-120",
            "claim": "Wrapping related operations in a transaction protects them from race conditions",
            "grade": "folklore",
            "boundary": "The commonly accepted remedy. [124] finds engine defaults leave transactions exposed to anomalies and adjustments rare, and [122] exploits exactly that through public APIs in twelve deployed applications",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the algorithm comparison find about that trade?": [
        {
            "area": "databases",
            "claimId": "databases-56",
            "claim": "Index selection algorithms differ widely in solution quality and runtime, and none dominates across the Join Order, TPC-H and TPC-DS benchmarks",
            "grade": "moderate",
            "boundary": "Eight algorithms on JOB, TPC-H and TPC-DS, analytical workloads",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Magic mirror in my hand, which is the best in the land?",
                    "url": "https://consensus.app/papers/details/9b89e5945e67561fa4d43e9137eee049/?utm_source=claude_desktop",
                    "authors": "Jan Kossmann et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the analysis call this pattern?": [
        {
            "area": "databases",
            "claimId": "databases-107",
            "claim": "SQL writers hinder themselves with self-inflicted complexity: unnecessary elements, over-used brackets and nesting, and incremental building on top of a persistent error",
            "grade": "moderate",
            "boundary": "8,000 intermediate and final student attempts at six exercises, analysed for correctness, execution order, edit distance and intricacy [113]",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "So many brackets! An analysis of how SQL learners (mis)manage complexity during query formulation",
                    "url": "https://consensus.app/papers/details/398c957f07b350e4a95bee6fd76b4508/?utm_source=claude_desktop",
                    "authors": "D. Miedema et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the anti-pattern catalogue find there?": [
        {
            "area": "databases",
            "claimId": "databases-14",
            "claim": "The literature catalogues 24 known database-access performance anti-patterns, and applications using raw SQL interfaces exhibit ten more that ORM-focused studies missed",
            "grade": "moderate",
            "boundary": "A literature survey plus bugs mined from applications using language-provided SQL interfaces (JDBC and the like)",
            "role": "key",
            "sources": [
                {
                    "n": 16,
                    "title": "Database-Access Performance Antipatterns in Database-Backed Web Applications",
                    "url": "https://consensus.app/papers/details/9040ac72b3175022afd6d56bcf6d16e2/?utm_source=claude_desktop",
                    "authors": "Shudi Shao et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the basis-factor study find could explain that?": [
        {
            "area": "databases",
            "claimId": "databases-22",
            "claim": "Implementation choices unrelated to the concurrency control protocol explain much of the reported performance difference between optimistic and multi-version control",
            "grade": "moderate",
            "boundary": "Main-memory multicore, TPC-C at varying contention. About basis factors in implementations, not about disk engines",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Opportunities for optimism in contended main-memory multicore transactions",
                    "url": "https://consensus.app/papers/details/6cc5fb0dcc8259e2ad48901f5a70af32/?utm_source=claude_desktop",
                    "authors": "Yihe Huang et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the basis-factor study recommend?": [
        {
            "area": "databases",
            "claimId": "databases-22",
            "claim": "Implementation choices unrelated to the concurrency control protocol explain much of the reported performance difference between optimistic and multi-version control",
            "grade": "moderate",
            "boundary": "Main-memory multicore, TPC-C at varying contention. About basis factors in implementations, not about disk engines",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Opportunities for optimism in contended main-memory multicore transactions",
                    "url": "https://consensus.app/papers/details/6cc5fb0dcc8259e2ad48901f5a70af32/?utm_source=claude_desktop",
                    "authors": "Yihe Huang et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the basis-factor study say to check?": [
        {
            "area": "databases",
            "claimId": "databases-22",
            "claim": "Implementation choices unrelated to the concurrency control protocol explain much of the reported performance difference between optimistic and multi-version control",
            "grade": "moderate",
            "boundary": "Main-memory multicore, TPC-C at varying contention. About basis factors in implementations, not about disk engines",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Opportunities for optimism in contended main-memory multicore transactions",
                    "url": "https://consensus.app/papers/details/6cc5fb0dcc8259e2ad48901f5a70af32/?utm_source=claude_desktop",
                    "authors": "Yihe Huang et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the benchmark comparison find?": [
        {
            "area": "databases",
            "claimId": "databases-15",
            "claim": "Database practitioners report difficulty tuning ORM tools and distrust of their effectiveness, and ORM-generated queries measure worse than hand-written SQL on a benchmark",
            "grade": "moderate",
            "boundary": "A practitioner survey and one benchmark comparison [17]; [55] is one experimental system on SQLAlchemy with zero citations",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Investigating the Effects of Object-Relational Impedance Mismatch on the Efficiency of Object-Relational Mapping Frameworks",
                    "url": "https://consensus.app/papers/details/160fd700adcb502f85da02361c7d547e/?utm_source=claude_desktop",
                    "authors": "Derek Colley et al.",
                    "year": 2020
                },
                {
                    "n": 55,
                    "title": "INTELLIGENT ANALYSIS OF PERFORMANCE RESULTS BASED ON OBJECT-RELATIONAL MAPPING STRATEGIES AND FOREIGN KEY CONSTRAINTS IN SQL DATABASES",
                    "url": "https://consensus.app/papers/details/b0df89a8b6b75f65b47bc7d1cedeaae4/?utm_source=claude_desktop",
                    "authors": "Oleksandra Rybak et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the benchmark comparison measure?": [
        {
            "area": "databases",
            "claimId": "databases-15",
            "claim": "Database practitioners report difficulty tuning ORM tools and distrust of their effectiveness, and ORM-generated queries measure worse than hand-written SQL on a benchmark",
            "grade": "moderate",
            "boundary": "A practitioner survey and one benchmark comparison [17]; [55] is one experimental system on SQLAlchemy with zero citations",
            "role": "key",
            "sources": [
                {
                    "n": 17,
                    "title": "Investigating the Effects of Object-Relational Impedance Mismatch on the Efficiency of Object-Relational Mapping Frameworks",
                    "url": "https://consensus.app/papers/details/160fd700adcb502f85da02361c7d547e/?utm_source=claude_desktop",
                    "authors": "Derek Colley et al.",
                    "year": 2020
                },
                {
                    "n": 55,
                    "title": "INTELLIGENT ANALYSIS OF PERFORMANCE RESULTS BASED ON OBJECT-RELATIONAL MAPPING STRATEGIES AND FOREIGN KEY CONSTRAINTS IN SQL DATABASES",
                    "url": "https://consensus.app/papers/details/b0df89a8b6b75f65b47bc7d1cedeaae4/?utm_source=claude_desktop",
                    "authors": "Oleksandra Rybak et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the benchmark predict about this?": [
        {
            "area": "databases",
            "claimId": "databases-07",
            "claim": "Learned cardinality estimators are more accurate than histograms and sampling but cannot keep up with frequent data updates, and their errors become unpredictable when correlation, skew or domain size changes",
            "grade": "moderate",
            "boundary": "Five learned methods against eight traditional on four datasets, static then dynamic (frequent updates). As of 2020",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Are We Ready For Learned Cardinality Estimation?",
                    "url": "https://consensus.app/papers/details/ee1617b8c68351f9bdff7e3adb89846f/?utm_source=claude_desktop",
                    "authors": "Xiaoying Wang et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the benchmark say that cap costs?": [
        {
            "area": "databases",
            "claimId": "databases-03",
            "claim": "Exhaustive plan enumeration improves query performance even when the cardinality estimates feeding it are wrong",
            "grade": "moderate",
            "boundary": "Main-memory, JOB. Exhaustive dynamic programming against heuristics; the gain is despite, not because of, the estimates",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did the benchmark say the leaderboard measures?": [
        {
            "area": "databases",
            "claimId": "databases-06",
            "claim": "Estimation accuracy measured by q-error does not predict plan quality: an estimator with worse accuracy can produce cheaper plans and faster runtimes",
            "grade": "moderate",
            "boundary": "STATS-CEB and CEB on PostgreSQL. q-error is the accuracy metric; P-Error [4] and Flow-Loss [9] are the alternatives that track plan quality",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Cardinality Estimation in DBMS: A Comprehensive Benchmark Evaluation",
                    "url": "https://consensus.app/papers/details/6a012ab24f075ef5825d9c06cf6c3467/?utm_source=claude_desktop",
                    "authors": "Yuxing Han et al.",
                    "year": 2021
                },
                {
                    "n": 9,
                    "title": "Flow-Loss: Learning Cardinality Estimates That Matter",
                    "url": "https://consensus.app/papers/details/88aec190383152c9b74c44fdf22c46e9/?utm_source=claude_desktop",
                    "authors": "Parimarjan Negi et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-76",
            "claim": "A more accurate cardinality estimator always produces a better plan",
            "grade": "folklore",
            "boundary": "The assumption behind ranking estimators by q-error. [4] and [9] show an estimator with worse accuracy producing cheaper plans and faster runtimes",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the catalog audit of four applications suggest?": [
        {
            "area": "databases",
            "claimId": "databases-99",
            "claim": "Real PostgreSQL databases miss the declarative constraints their data needs: of four applications inspected through the system catalog, only one had any CHECK constraint, and all four were missing uniqueness, foreign key and not-null constraints",
            "grade": "moderate",
            "boundary": "Four programs, three open source, on PostgreSQL, detected by catalog queries [101]. Consistent with [31] and [46] on foreign keys",
            "role": "key",
            "sources": [
                {
                    "n": 101,
                    "title": "The Usage of Declarative Integrity Constraints in the SQL Databases of Some Existing Software",
                    "url": "https://consensus.app/papers/details/aca5a72237005baba225e790eab083ab/?utm_source=claude_desktop",
                    "authors": "Erki Eessaar",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the classic simulation conclude?": [
        {
            "area": "databases",
            "claimId": "databases-26",
            "claim": "Multi-version algorithms improve concurrency despite the extra disk reads for old versions, and the cost of maintaining versions decides whether the benefit survives",
            "grade": "moderate",
            "boundary": "A 1986 simulation study; the qualitative result is what survives, not the numbers",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "The performance of multiversion concurrency control algorithms",
                    "url": "https://consensus.app/papers/details/f1fa9f353a145eb28bf5f4cfd18bcc01/?utm_source=claude_desktop",
                    "authors": "M. Carey et al.",
                    "year": 1986
                }
            ]
        }
    ],
    "What did the classic simulation study find?": [
        {
            "area": "databases",
            "claimId": "databases-26",
            "claim": "Multi-version algorithms improve concurrency despite the extra disk reads for old versions, and the cost of maintaining versions decides whether the benefit survives",
            "grade": "moderate",
            "boundary": "A 1986 simulation study; the qualitative result is what survives, not the numbers",
            "role": "key",
            "sources": [
                {
                    "n": 30,
                    "title": "The performance of multiversion concurrency control algorithms",
                    "url": "https://consensus.app/papers/details/f1fa9f353a145eb28bf5f4cfd18bcc01/?utm_source=claude_desktop",
                    "authors": "M. Carey et al.",
                    "year": 1986
                }
            ]
        }
    ],
    "What did the collateral-evolution study find can follow?": [
        {
            "area": "databases",
            "claimId": "databases-30",
            "claim": "Evolving an application separately from its database or its storage format causes data loss, program failure or degraded performance",
            "grade": "moderate",
            "boundary": "Two open-source applications and three database file formats, 2009",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Collateral evolution of applications and databases",
                    "url": "https://consensus.app/papers/details/7585395fb9c25dcc89c95bc4beb135b6/?utm_source=claude_desktop",
                    "authors": "Dien-Yen Lin et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What did the compaction study identify as the lever?": [
        {
            "area": "databases",
            "claimId": "databases-65",
            "claim": "The compaction strategy decides an LSM engine's write amplification, throughput, lookup cost and space, and most engines ship one hand-picked strategy",
            "grade": "moderate",
            "boundary": "Ten compaction strategies analysed on an LSM engine; twelve observations about the design space",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Constructing and Analyzing the LSM Compaction Design Space",
                    "url": "https://consensus.app/papers/details/fe01e75e48205586aa93ab490183b9c1/?utm_source=claude_desktop",
                    "authors": "Subhadeep Sarkar et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the comparison suggest about the payoff?": [
        {
            "area": "databases",
            "claimId": "databases-04",
            "claim": "Without indexes, cardinality estimates have marginal impact on plan quality; with indexes, a wrong estimate picks the wrong physical operator even when the join order is right",
            "grade": "moderate",
            "boundary": "One study on JOB, arXiv with three citations. Non-indexed against indexed settings, and highly parallel main-memory engines where estimates matter less. Treat as one measurement",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Analyzing Query Optimizer Performance in the Presence and Absence of Cardinality Estimates",
                    "url": "https://consensus.app/papers/details/a5466fea328f53dfb1726810e76535b2/?utm_source=claude_desktop",
                    "authors": "Asoke Datta et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the complexity analysis call the pattern?": [
        {
            "area": "databases",
            "claimId": "databases-107",
            "claim": "SQL writers hinder themselves with self-inflicted complexity: unnecessary elements, over-used brackets and nesting, and incremental building on top of a persistent error",
            "grade": "moderate",
            "boundary": "8,000 intermediate and final student attempts at six exercises, analysed for correctness, execution order, edit distance and intricacy [113]",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "So many brackets! An analysis of how SQL learners (mis)manage complexity during query formulation",
                    "url": "https://consensus.app/papers/details/398c957f07b350e4a95bee6fd76b4508/?utm_source=claude_desktop",
                    "authors": "D. Miedema et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What did the decision-support measurement conclude?": [
        {
            "area": "databases",
            "claimId": "databases-43",
            "claim": "In decision-support databases the extra volume from a lower normal form costs more than the reduced joins save, even for small databases, on three relational servers",
            "grade": "moderate",
            "boundary": "A decision-support (read-heavy) database on three relational servers; not a transactional workload",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "The effects of database normalization on decision support system performance",
                    "url": "https://consensus.app/papers/details/8431d29fe5645ca99194b6e84022e6a9/?utm_source=claude_desktop",
                    "authors": "Marin Fotache et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-77",
            "claim": "Denormalising a schema always makes reads faster",
            "grade": "folklore",
            "boundary": "The stated reason for most denormalisation. [47], [48] and [49] each measured the redundancy penalty outrunning the join saving; only [50] found the belief holding, and it did not report the buffer-pool boundary",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the deployment study warn about next?": [
        {
            "area": "databases",
            "claimId": "databases-07",
            "claim": "Learned cardinality estimators are more accurate than histograms and sampling but cannot keep up with frequent data updates, and their errors become unpredictable when correlation, skew or domain size changes",
            "grade": "moderate",
            "boundary": "Five learned methods against eight traditional on four datasets, static then dynamic (frequent updates). As of 2020",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Are We Ready For Learned Cardinality Estimation?",
                    "url": "https://consensus.app/papers/details/ee1617b8c68351f9bdff7e3adb89846f/?utm_source=claude_desktop",
                    "authors": "Xiaoying Wang et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the design-decision study say about that?": [
        {
            "area": "databases",
            "claimId": "databases-20",
            "claim": "In a multi-core in-memory setting, MVCC synchronisation overhead can outweigh the benefit of multi-versioning, and version storage, garbage collection and index management each become the bottleneck under different workloads",
            "grade": "moderate",
            "boundary": "An in-memory DBMS on a multi-core server, OLTP workloads. Does not transfer to disk-based engines without [91]",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "An Empirical Evaluation of In-Memory Multi-Version Concurrency Control",
                    "url": "https://consensus.app/papers/details/44620a00f82c56e39da262af3512a15d/?utm_source=claude_desktop",
                    "authors": "Yingjun Wu et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did the design-space analysis find about a fixed choice?": [
        {
            "area": "databases",
            "claimId": "databases-65",
            "claim": "The compaction strategy decides an LSM engine's write amplification, throughput, lookup cost and space, and most engines ship one hand-picked strategy",
            "grade": "moderate",
            "boundary": "Ten compaction strategies analysed on an LSM engine; twelve observations about the design space",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Constructing and Analyzing the LSM Compaction Design Space",
                    "url": "https://consensus.app/papers/details/fe01e75e48205586aa93ab490183b9c1/?utm_source=claude_desktop",
                    "authors": "Subhadeep Sarkar et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the design-space study show about that?": [
        {
            "area": "databases",
            "claimId": "databases-65",
            "claim": "The compaction strategy decides an LSM engine's write amplification, throughput, lookup cost and space, and most engines ship one hand-picked strategy",
            "grade": "moderate",
            "boundary": "Ten compaction strategies analysed on an LSM engine; twelve observations about the design space",
            "role": "key",
            "sources": [
                {
                    "n": 72,
                    "title": "Constructing and Analyzing the LSM Compaction Design Space",
                    "url": "https://consensus.app/papers/details/fe01e75e48205586aa93ab490183b9c1/?utm_source=claude_desktop",
                    "authors": "Subhadeep Sarkar et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the durability-bug study say about existing tools?": [
        {
            "area": "databases",
            "claimId": "databases-38",
            "claim": "Durability bugs in production engines manifest as data loss, inconsistency, log corruption and unavailability, and are triggered by faults during file-system or kernel calls; a targeted tester found 48 unknown ones, eight with CVEs",
            "grade": "moderate",
            "boundary": "Four widely used engines for the 43 studied bugs, eight for the 48 new; fault injection at file-system and kernel calls",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Fawkes: Finding Data Durability Bugs in DBMSs via Recovered Data State Verification",
                    "url": "https://consensus.app/papers/details/904e66f10b865e238a37d9b903a87ed7/?utm_source=claude_desktop",
                    "authors": "Zhiyong Wu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did the embedded-schema study find about that reuse?": [
        {
            "area": "databases",
            "claimId": "databases-34",
            "claim": "Schema change patterns and frequency in embedded databases differ from those in enterprise databases",
            "grade": "moderate",
            "boundary": "Four open-source programs with embedded schemas (Firefox, Monotone, BiblioteQ, Vienna), 18 cumulative years",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Schema evolution analysis for embedded databases",
                    "url": "https://consensus.app/papers/details/f9313458860354a2b0d367465e23fc81/?utm_source=claude_desktop",
                    "authors": "Shengfeng Wu et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What did the embedded-schema study warn about?": [
        {
            "area": "databases",
            "claimId": "databases-34",
            "claim": "Schema change patterns and frequency in embedded databases differ from those in enterprise databases",
            "grade": "moderate",
            "boundary": "Four open-source programs with embedded schemas (Firefox, Monotone, BiblioteQ, Vienna), 18 cumulative years",
            "role": "key",
            "sources": [
                {
                    "n": 38,
                    "title": "Schema evolution analysis for embedded databases",
                    "url": "https://consensus.app/papers/details/f9313458860354a2b0d367465e23fc81/?utm_source=claude_desktop",
                    "authors": "Shengfeng Wu et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What did the estimation benchmark conclude?": [
        {
            "area": "databases",
            "claimId": "databases-06",
            "claim": "Estimation accuracy measured by q-error does not predict plan quality: an estimator with worse accuracy can produce cheaper plans and faster runtimes",
            "grade": "moderate",
            "boundary": "STATS-CEB and CEB on PostgreSQL. q-error is the accuracy metric; P-Error [4] and Flow-Loss [9] are the alternatives that track plan quality",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Cardinality Estimation in DBMS: A Comprehensive Benchmark Evaluation",
                    "url": "https://consensus.app/papers/details/6a012ab24f075ef5825d9c06cf6c3467/?utm_source=claude_desktop",
                    "authors": "Yuxing Han et al.",
                    "year": 2021
                },
                {
                    "n": 9,
                    "title": "Flow-Loss: Learning Cardinality Estimates That Matter",
                    "url": "https://consensus.app/papers/details/88aec190383152c9b74c44fdf22c46e9/?utm_source=claude_desktop",
                    "authors": "Parimarjan Negi et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-76",
            "claim": "A more accurate cardinality estimator always produces a better plan",
            "grade": "folklore",
            "boundary": "The assumption behind ranking estimators by q-error. [4] and [9] show an estimator with worse accuracy producing cheaper plans and faster runtimes",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the estimation benchmark propose instead?": [
        {
            "area": "databases",
            "claimId": "databases-06",
            "claim": "Estimation accuracy measured by q-error does not predict plan quality: an estimator with worse accuracy can produce cheaper plans and faster runtimes",
            "grade": "moderate",
            "boundary": "STATS-CEB and CEB on PostgreSQL. q-error is the accuracy metric; P-Error [4] and Flow-Loss [9] are the alternatives that track plan quality",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Cardinality Estimation in DBMS: A Comprehensive Benchmark Evaluation",
                    "url": "https://consensus.app/papers/details/6a012ab24f075ef5825d9c06cf6c3467/?utm_source=claude_desktop",
                    "authors": "Yuxing Han et al.",
                    "year": 2021
                },
                {
                    "n": 9,
                    "title": "Flow-Loss: Learning Cardinality Estimates That Matter",
                    "url": "https://consensus.app/papers/details/88aec190383152c9b74c44fdf22c46e9/?utm_source=claude_desktop",
                    "authors": "Parimarjan Negi et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-76",
            "claim": "A more accurate cardinality estimator always produces a better plan",
            "grade": "folklore",
            "boundary": "The assumption behind ranking estimators by q-error. [4] and [9] show an estimator with worse accuracy producing cheaper plans and faster runtimes",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the F1 protocol require of the lag?": [
        {
            "area": "databases",
            "claimId": "databases-60",
            "claim": "Many common schema changes cause anomalies and corruption in a distributed store unless they are replaced by a sequence of changes in which every server is at most one schema version behind",
            "grade": "moderate",
            "boundary": "F1, a globally distributed store with stateless servers and no global membership. The one-version-behind rule is that system's protocol",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Online, Asynchronous Schema Change in F1",
                    "url": "https://consensus.app/papers/details/50f8df5fb7965381ae918bc805c59b90/?utm_source=claude_desktop",
                    "authors": "I. Rae et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What did the greedy order cost at execution?": [
        {
            "area": "databases",
            "claimId": "databases-03",
            "claim": "Exhaustive plan enumeration improves query performance even when the cardinality estimates feeding it are wrong",
            "grade": "moderate",
            "boundary": "Main-memory, JOB. Exhaustive dynamic programming against heuristics; the gain is despite, not because of, the estimates",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did the histories show such tables doing?": [
        {
            "area": "databases",
            "claimId": "databases-48",
            "claim": "Tables not involved in any foreign key tend to see few or no schema updates; the tables with many foreign keys are born early and are the ones heavily updated",
            "grade": "moderate",
            "boundary": "Open-source schema histories modelled as graphs; correlational, with no causal direction established",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "A Study on the Effect of a Table's Involvement in Foreign Keys to its Schema Evolution",
                    "url": "https://consensus.app/papers/details/4204be922a485c7b8b86d5511b4916cc/?utm_source=claude_desktop",
                    "authors": "K. Dimolikas et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the histories show?": [
        {
            "area": "databases",
            "claimId": "databases-42",
            "claim": "Foreign keys are scarce in open-source schemas, do not grow in step with tables, and were removed entirely from two projects' schemas",
            "grade": "moderate",
            "boundary": "Six open-source schema histories [46]; 221,171 schemas mined from GitHub SQL files [54]. Open source and public code, not enterprise",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Schema evolution and foreign keys: a study on usage, heartbeat of change and relationship of foreign keys to table activity",
                    "url": "https://consensus.app/papers/details/cc138aa5ddf85a4db87670fe4e93ab5b/?utm_source=claude_desktop",
                    "authors": "Panos Vassiliadis et al.",
                    "year": 2019
                },
                {
                    "n": 54,
                    "title": "SchemaPile: A Large Collection of Relational Database Schemas",
                    "url": "https://consensus.app/papers/details/ca686c77641f55629fee63d7eeb8f7bf/?utm_source=claude_desktop",
                    "authors": "Till Döhmen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the implementers' evaluation show?": [
        {
            "area": "databases",
            "claimId": "databases-88",
            "claim": "PostgreSQL's serializable isolation, built on serializable snapshot isolation, performs only slightly below snapshot isolation and significantly beats two-phase locking on read-intensive workloads",
            "grade": "moderate",
            "boundary": "PostgreSQL 9.1 on several benchmarks [88]; the algorithm's original implementation on a relational engine [89]. Read-intensive workloads show the largest advantage over two-phase locking",
            "role": "key",
            "sources": [
                {
                    "n": 88,
                    "title": "Serializable Snapshot Isolation in PostgreSQL",
                    "url": "https://consensus.app/papers/details/ddcc144157f2502f870bc20ec31f0fd0/?utm_source=claude_desktop",
                    "authors": "Dan R. K. Ports et al.",
                    "year": 2012
                },
                {
                    "n": 89,
                    "title": "Serializable isolation for snapshot databases",
                    "url": "https://consensus.app/papers/details/992c6cb6360555b98667510cf98f61fa/?utm_source=claude_desktop",
                    "authors": "Michael J. Cahill et al.",
                    "year": 2009
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-80",
            "claim": "Serializable isolation is too slow to use in production",
            "grade": "folklore",
            "boundary": "The reason engines default to weaker levels. [27] measures serializable execution on a main-memory engine at very little cost over snapshot isolation, and [88] measures PostgreSQL's on disk only slightly below it",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the in-memory evaluation find at high thread counts?": [
        {
            "area": "databases",
            "claimId": "databases-20",
            "claim": "In a multi-core in-memory setting, MVCC synchronisation overhead can outweigh the benefit of multi-versioning, and version storage, garbage collection and index management each become the bottleneck under different workloads",
            "grade": "moderate",
            "boundary": "An in-memory DBMS on a multi-core server, OLTP workloads. Does not transfer to disk-based engines without [91]",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "An Empirical Evaluation of In-Memory Multi-Version Concurrency Control",
                    "url": "https://consensus.app/papers/details/44620a00f82c56e39da262af3512a15d/?utm_source=claude_desktop",
                    "authors": "Yingjun Wu et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did the in-memory study say background cleaning risks?": [
        {
            "area": "databases",
            "claimId": "databases-129",
            "claim": "In hybrid transactional and analytical workloads the reclamation of old row versions often becomes the bottleneck: under long-running queries the version count grows and slows the whole system, and background cleaning leaves the engine vulnerable to spikes",
            "grade": "moderate",
            "boundary": "An in-memory MVCC engine under HTAP and TPC-C [136]; the same mechanism on disk is [26] and [91]",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "Scalable Garbage Collection for In-Memory MVCC Systems",
                    "url": "https://consensus.app/papers/details/007c263c600e5adc94b3ce0092c4c829/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the industrial port find?": [
        {
            "area": "databases",
            "claimId": "databases-13",
            "claim": "The performance impact of an ORM anti-pattern depends on the workload and the database settings, and some anti-patterns are specific to one framework or language",
            "grade": "moderate",
            "boundary": "One industrial Laravel (PHP) application and one open-source one; 17 anti-patterns from prior work re-tested",
            "role": "key",
            "sources": [
                {
                    "n": 13,
                    "title": "An Industrial Experience Report on Performance-Aware Refactoring on a Database-Centric Web Application",
                    "url": "https://consensus.app/papers/details/daa3b5b9f61e5769ae61ce38c01bae41/?utm_source=claude_desktop",
                    "authors": "Z. Jiang et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the injection reproduce?": [
        {
            "area": "databases",
            "claimId": "databases-39",
            "claim": "Injecting lost and torn writes reproduces known durability bugs and finds new ones in PostgreSQL, etcd, ZooKeeper, Redis and LevelDB",
            "grade": "moderate",
            "boundary": "Seven systems under lost and torn write injection on a simulated POSIX file system",
            "role": "key",
            "sources": [
                {
                    "n": 43,
                    "title": "When Amnesia Strikes: Understanding and Reproducing Data Loss Bugs with Fault Injection",
                    "url": "https://consensus.app/papers/details/0e99ed0d1a8353ebb52415d2bb1d4fb9/?utm_source=claude_desktop",
                    "authors": "Maria Ramos et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the knob study find about five knobs?": [
        {
            "area": "databases",
            "claimId": "databases-126",
            "claim": "Tuning five knobs reaches 99 percent of the performance the best configuration of many knobs reaches, on Cassandra under YCSB and again on PostgreSQL",
            "grade": "moderate",
            "boundary": "YCSB workload A on Cassandra, then other workloads and PostgreSQL [132]. Which five differs by workload",
            "role": "key",
            "sources": [
                {
                    "n": 132,
                    "title": "Too Many Knobs to Tune? Towards Faster Database Tuning by Pre-selecting Important Knobs",
                    "url": "https://consensus.app/papers/details/744bbaee130a5320a1401ae47163882c/?utm_source=claude_desktop",
                    "authors": "Konstantinos Kanellis et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the learned one lack under updates?": [
        {
            "area": "databases",
            "claimId": "databases-07",
            "claim": "Learned cardinality estimators are more accurate than histograms and sampling but cannot keep up with frequent data updates, and their errors become unpredictable when correlation, skew or domain size changes",
            "grade": "moderate",
            "boundary": "Five learned methods against eight traditional on four datasets, static then dynamic (frequent updates). As of 2020",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Are We Ready For Learned Cardinality Estimation?",
                    "url": "https://consensus.app/papers/details/ee1617b8c68351f9bdff7e3adb89846f/?utm_source=claude_desktop",
                    "authors": "Xiaoying Wang et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the lock-manager studies suggest first?": [
        {
            "area": "databases",
            "claimId": "databases-119",
            "claim": "On multicore hardware the centralised lock manager is the first contended component in an engine, and bypassing it for hot locks or assigning work by data rather than by thread raised throughput up to 4.8 times",
            "grade": "moderate",
            "boundary": "Shore-MT prototypes on 2009 and 2010 multicore hardware [127][128]; engine internals, not application code",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Improving OLTP Scalability using Speculative Lock Inheritance",
                    "url": "https://consensus.app/papers/details/1bbb92e9b9985169b013162fb62f7e59/?utm_source=claude_desktop",
                    "authors": "Ryan Johnson et al.",
                    "year": 2009
                },
                {
                    "n": 128,
                    "title": "Data-oriented transaction execution",
                    "url": "https://consensus.app/papers/details/8a16bf8cc66d5c509fc7bea9b16cd119/?utm_source=claude_desktop",
                    "authors": "Ippokratis Pandis et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What did the measurement of that change find?": [
        {
            "area": "databases",
            "claimId": "databases-49",
            "claim": "Foreign key constraints have a negligible effect on raw SQL query performance, within experimental variance",
            "grade": "moderate",
            "boundary": "One experimental system on SQLAlchemy and three queries, zero citations. Raw SQL only; the ORM path showed N+1 costs unrelated to the constraints",
            "role": "key",
            "sources": [
                {
                    "n": 55,
                    "title": "INTELLIGENT ANALYSIS OF PERFORMANCE RESULTS BASED ON OBJECT-RELATIONAL MAPPING STRATEGIES AND FOREIGN KEY CONSTRAINTS IN SQL DATABASES",
                    "url": "https://consensus.app/papers/details/b0df89a8b6b75f65b47bc7d1cedeaae4/?utm_source=claude_desktop",
                    "authors": "Oleksandra Rybak et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did the measurements say about that fit?": [
        {
            "area": "databases",
            "claimId": "databases-21",
            "claim": "Single-version locking performs well when transactions are short and contention is low, and degrades under hotspots and long-running transactions where multi-version schemes do not",
            "grade": "moderate",
            "boundary": "Main-memory engines under a prototype, 2011. The single-version case is the one most disk-based engines no longer ship",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "High-Performance Concurrency Control Mechanisms for Main-Memory Databases",
                    "url": "https://consensus.app/papers/details/1f3d1ae8ae935a1981c55520b056318d/?utm_source=claude_desktop",
                    "authors": "P. Larson et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "What did the million-execution study find?": [
        {
            "area": "databases",
            "claimId": "databases-69",
            "claim": "The prevalence of empirically suboptimal plans correlates with the number of operators an engine supports, across four engines and over a million executions",
            "grade": "moderate",
            "boundary": "Four engines, thousands of queries and over a million executions; a correlational and structural-equation model, not an experiment on operator count",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Identifying the Root Causes of DBMS Suboptimality",
                    "url": "https://consensus.app/papers/details/d81d280aa8e05d9099a774fb815fc973/?utm_source=claude_desktop",
                    "authors": "Sabah Currim et al.",
                    "year": 2024
                },
                {
                    "n": 80,
                    "title": "Have query optimizers hit the wall?",
                    "url": "https://consensus.app/papers/details/90931134987558ca8a3c7006970306f5/?utm_source=claude_desktop",
                    "authors": "R. Snodgrass et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the MVCC evaluation identify?": [
        {
            "area": "databases",
            "claimId": "databases-20",
            "claim": "In a multi-core in-memory setting, MVCC synchronisation overhead can outweigh the benefit of multi-versioning, and version storage, garbage collection and index management each become the bottleneck under different workloads",
            "grade": "moderate",
            "boundary": "An in-memory DBMS on a multi-core server, OLTP workloads. Does not transfer to disk-based engines without [91]",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "An Empirical Evaluation of In-Memory Multi-Version Concurrency Control",
                    "url": "https://consensus.app/papers/details/44620a00f82c56e39da262af3512a15d/?utm_source=claude_desktop",
                    "authors": "Yingjun Wu et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What did the n-tier study find about a shared setting?": [
        {
            "area": "databases",
            "claimId": "databases-71",
            "claim": "Thread-pool and connection-pool sizes significantly affect an n-tier application's performance at high utilisation, and a size that is right on one hardware configuration is over- or under-allocated on a slightly different one",
            "grade": "moderate",
            "boundary": "RUBBoS on an n-tier setup in the cloud [82]; TPC-W with request-wide connection caching [83]. Web application servers, not the engine alone",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Optimizing N-Tier Application Scalability in the Cloud",
                    "url": "https://consensus.app/papers/details/8edfb74b3d7f5c3e893b2822e2b796cf/?utm_source=claude_desktop",
                    "authors": "Qingyang Wang et al.",
                    "year": 2019
                },
                {
                    "n": 83,
                    "title": "Optimizing utilization of resource pools in web application servers",
                    "url": "https://consensus.app/papers/details/cd56caefca555678beb36bf23d8a2479/?utm_source=claude_desktop",
                    "authors": "Alexander Totok et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What did the n-tier study find about such copies?": [
        {
            "area": "databases",
            "claimId": "databases-71",
            "claim": "Thread-pool and connection-pool sizes significantly affect an n-tier application's performance at high utilisation, and a size that is right on one hardware configuration is over- or under-allocated on a slightly different one",
            "grade": "moderate",
            "boundary": "RUBBoS on an n-tier setup in the cloud [82]; TPC-W with request-wide connection caching [83]. Web application servers, not the engine alone",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Optimizing N-Tier Application Scalability in the Cloud",
                    "url": "https://consensus.app/papers/details/8edfb74b3d7f5c3e893b2822e2b796cf/?utm_source=claude_desktop",
                    "authors": "Qingyang Wang et al.",
                    "year": 2019
                },
                {
                    "n": 83,
                    "title": "Optimizing utilization of resource pools in web application servers",
                    "url": "https://consensus.app/papers/details/cd56caefca555678beb36bf23d8a2479/?utm_source=claude_desktop",
                    "authors": "Alexander Totok et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What did the planner most likely know?": [
        {
            "area": "databases",
            "claimId": "databases-109",
            "claim": "Popular engines detect semantic errors and complications in a query during planning and yet often do not tell the user, so a query that runs is not a query that was checked",
            "grade": "moderate",
            "boundary": "A demonstration across several popular engines of what the planner detects and what it reports [116]",
            "role": "key",
            "sources": [
                {
                    "n": 116,
                    "title": "Query Execution Plans and Semantic Errors: Usability and Educational Opportunities",
                    "url": "https://consensus.app/papers/details/38cca59eadc35a2f84c88f0162f529d0/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the pooling measurements favour?": [
        {
            "area": "databases",
            "claimId": "databases-72",
            "claim": "A small connection pool beats a large one: five connections an instance gave the best latency in a three-instance service, and a pooler in front of PostgreSQL cut host CPU by 15 percent and memory by 25 to 50 percent",
            "grade": "moderate",
            "boundary": "One roles-and-permissions microservice at one to ten connections [84] and PgBouncer on a virtual machine under load [85]. Both low-citation; the direction, not the numbers, is what transfers",
            "role": "key",
            "sources": [
                {
                    "n": 84,
                    "title": "Database Connection Pool in Microservice Architecture",
                    "url": "https://consensus.app/papers/details/47e0d788e35e5f638b93caa594c725db/?utm_source=claude_desktop",
                    "authors": "Nur Ayuni Nor Sobri et al.",
                    "year": 2022
                },
                {
                    "n": 85,
                    "title": "Evaluation of connection pool PgBouncer efficiency for optimizing relational database computing resources",
                    "url": "https://consensus.app/papers/details/af1fc17522df57eb98bf01667b1edeb7/?utm_source=claude_desktop",
                    "authors": "A. S. Boronnikov et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-86",
            "claim": "A bigger connection pool gives more throughput",
            "grade": "folklore",
            "boundary": "[84] found five connections an instance best, and [82] found the right pool size changes with the hardware and can be an over-allocation",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the practitioner survey conclude about the research?": [
        {
            "area": "databases",
            "claimId": "databases-101",
            "claim": "SQL's treatment of NULL causes multiple distinct problems in everyday use according to a survey of database practitioners, and humans find the outcome of a test hard to predict when NULL meets a foreign key or a CHECK constraint",
            "grade": "moderate",
            "boundary": "A practitioner survey on null usage [103] and a human study of 96 generated schema tests [104]. The survey also finds foundational null research aimed at problems of limited practical relevance",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Troubles with Nulls, Views from the Users",
                    "url": "https://consensus.app/papers/details/d079f85c996c5d41bbb17cdf5cc8f659/?utm_source=claude_desktop",
                    "authors": "Etienne Toussaint et al.",
                    "year": 2022
                },
                {
                    "n": 104,
                    "title": "What Factors Make SQL Test Cases Understandable for Testers? A Human Study of Automated Test Data Generation Techniques",
                    "url": "https://consensus.app/papers/details/aad88b43084d57359cc56ac0ecb20dd2/?utm_source=claude_desktop",
                    "authors": "Abdullah Alsharif et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the practitioner survey say about that research?": [
        {
            "area": "databases",
            "claimId": "databases-101",
            "claim": "SQL's treatment of NULL causes multiple distinct problems in everyday use according to a survey of database practitioners, and humans find the outcome of a test hard to predict when NULL meets a foreign key or a CHECK constraint",
            "grade": "moderate",
            "boundary": "A practitioner survey on null usage [103] and a human study of 96 generated schema tests [104]. The survey also finds foundational null research aimed at problems of limited practical relevance",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Troubles with Nulls, Views from the Users",
                    "url": "https://consensus.app/papers/details/d079f85c996c5d41bbb17cdf5cc8f659/?utm_source=claude_desktop",
                    "authors": "Etienne Toussaint et al.",
                    "year": 2022
                },
                {
                    "n": 104,
                    "title": "What Factors Make SQL Test Cases Understandable for Testers? A Human Study of Automated Test Data Generation Techniques",
                    "url": "https://consensus.app/papers/details/aad88b43084d57359cc56ac0ecb20dd2/?utm_source=claude_desktop",
                    "authors": "Abdullah Alsharif et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the presence-absence comparison suggest?": [
        {
            "area": "databases",
            "claimId": "databases-04",
            "claim": "Without indexes, cardinality estimates have marginal impact on plan quality; with indexes, a wrong estimate picks the wrong physical operator even when the join order is right",
            "grade": "moderate",
            "boundary": "One study on JOB, arXiv with three citations. Non-indexed against indexed settings, and highly parallel main-memory engines where estimates matter less. Treat as one measurement",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Analyzing Query Optimizer Performance in the Presence and Absence of Cardinality Estimates",
                    "url": "https://consensus.app/papers/details/a5466fea328f53dfb1726810e76535b2/?utm_source=claude_desktop",
                    "authors": "Asoke Datta et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the readiness study identify as the open problems?": [
        {
            "area": "databases",
            "claimId": "databases-07",
            "claim": "Learned cardinality estimators are more accurate than histograms and sampling but cannot keep up with frequent data updates, and their errors become unpredictable when correlation, skew or domain size changes",
            "grade": "moderate",
            "boundary": "Five learned methods against eight traditional on four datasets, static then dynamic (frequent updates). As of 2020",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Are We Ready For Learned Cardinality Estimation?",
                    "url": "https://consensus.app/papers/details/ee1617b8c68351f9bdff7e3adb89846f/?utm_source=claude_desktop",
                    "authors": "Xiaoying Wang et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the refactoring study call that afternoon?": [
        {
            "area": "databases",
            "claimId": "databases-123",
            "claim": "Updating application code to match a changed schema is error-prone and time-consuming for developers, and static analysis can automate the refactoring and the consistency check for Rails and Django applications",
            "grade": "moderate",
            "boundary": "A tool evaluated on Rails and Django applications [131]; the prior study it cites is [11]. Consistent with [35] on Java",
            "role": "key",
            "sources": [
                {
                    "n": 131,
                    "title": "Automated Code Refactoring upon Database-Schema Changes in Web Applications",
                    "url": "https://consensus.app/papers/details/f4295dbb96d951a39c1763c39960df69/?utm_source=claude_desktop",
                    "authors": "Sophie Xie et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the simplest criterion kill?": [
        {
            "area": "databases",
            "claimId": "databases-95",
            "claim": "Tests for a schema's integrity constraints kill from 12 percent of seeded constraint faults under the simplest coverage criterion to 96 percent under the most advanced, and little work tests constraints at all despite industry advice",
            "grade": "moderate",
            "boundary": "HyperSQL, PostgreSQL and SQLite over 34 schemas via mutation analysis; vendors interpret the SQL standard differently, so the criteria account for engine semantics [96][97]; [106] names the flaw kinds: incomplete primary keys, wrong foreign keys, omitted NOT NULL",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "The Effectiveness of Test Coverage Criteria for Relational Database Schema Integrity Constraints",
                    "url": "https://consensus.app/papers/details/ca49f1167da55242bc5a358681e9eb32/?utm_source=claude_desktop",
                    "authors": "Phil McMinn et al.",
                    "year": 2015
                },
                {
                    "n": 97,
                    "title": "Automatic Detection and Removal of Ineffective Mutants for the Mutation Analysis of Relational Database Schemas",
                    "url": "https://consensus.app/papers/details/14092413b6685ca2ac9a8bead6521774/?utm_source=claude_desktop",
                    "authors": "Phil McMinn et al.",
                    "year": 2019
                },
                {
                    "n": 106,
                    "title": "Search-Based Testing of Relational Schema Integrity Constraints Across Multiple Database Management Systems",
                    "url": "https://consensus.app/papers/details/7df137de77145fcaa56f85ce326e7606/?utm_source=claude_desktop",
                    "authors": "Gregory M. Kapfhammer et al.",
                    "year": 2013
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-96",
            "claim": "A declared constraint needs no test, because the engine enforces it",
            "grade": "folklore",
            "boundary": "The engine enforces the constraint that was written. [96] shows written constraints carry faults that only the advanced coverage criteria find, and [97] found tests for 27 of 34 schemas killing fewer than all non-equivalent mutants",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the simplest test criterion catch?": [
        {
            "area": "databases",
            "claimId": "databases-95",
            "claim": "Tests for a schema's integrity constraints kill from 12 percent of seeded constraint faults under the simplest coverage criterion to 96 percent under the most advanced, and little work tests constraints at all despite industry advice",
            "grade": "moderate",
            "boundary": "HyperSQL, PostgreSQL and SQLite over 34 schemas via mutation analysis; vendors interpret the SQL standard differently, so the criteria account for engine semantics [96][97]; [106] names the flaw kinds: incomplete primary keys, wrong foreign keys, omitted NOT NULL",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "The Effectiveness of Test Coverage Criteria for Relational Database Schema Integrity Constraints",
                    "url": "https://consensus.app/papers/details/ca49f1167da55242bc5a358681e9eb32/?utm_source=claude_desktop",
                    "authors": "Phil McMinn et al.",
                    "year": 2015
                },
                {
                    "n": 97,
                    "title": "Automatic Detection and Removal of Ineffective Mutants for the Mutation Analysis of Relational Database Schemas",
                    "url": "https://consensus.app/papers/details/14092413b6685ca2ac9a8bead6521774/?utm_source=claude_desktop",
                    "authors": "Phil McMinn et al.",
                    "year": 2019
                },
                {
                    "n": 106,
                    "title": "Search-Based Testing of Relational Schema Integrity Constraints Across Multiple Database Management Systems",
                    "url": "https://consensus.app/papers/details/7df137de77145fcaa56f85ce326e7606/?utm_source=claude_desktop",
                    "authors": "Gregory M. Kapfhammer et al.",
                    "year": 2013
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-96",
            "claim": "A declared constraint needs no test, because the engine enforces it",
            "grade": "folklore",
            "boundary": "The engine enforces the constraint that was written. [96] shows written constraints carry faults that only the advanced coverage criteria find, and [97] found tests for 27 of 34 schemas killing fewer than all non-equivalent mutants",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did the six-file-system study call such assumptions?": [
        {
            "area": "databases",
            "claimId": "databases-37",
            "claim": "The correctness of an application's crash-consistency protocol depends on persistence properties that vary widely across six Linux file systems, and eleven widely used systems carried 60 crash vulnerabilities between them",
            "grade": "moderate",
            "boundary": "Six Linux file systems and eleven applications in 2014. About application update protocols, not engine internals alone",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "All File Systems Are Not Created Equal: On the Complexity of Crafting Crash-Consistent Applications",
                    "url": "https://consensus.app/papers/details/cc865cc4398b5298b4a7eb0bdf411c6b/?utm_source=claude_desktop",
                    "authors": "Thanumalayan Sankaranarayana Pillai et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did the six-file-system study say about that policy?": [
        {
            "area": "databases",
            "claimId": "databases-37",
            "claim": "The correctness of an application's crash-consistency protocol depends on persistence properties that vary widely across six Linux file systems, and eleven widely used systems carried 60 crash vulnerabilities between them",
            "grade": "moderate",
            "boundary": "Six Linux file systems and eleven applications in 2014. About application update protocols, not engine internals alone",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "All File Systems Are Not Created Equal: On the Complexity of Crafting Crash-Consistent Applications",
                    "url": "https://consensus.app/papers/details/cc865cc4398b5298b4a7eb0bdf411c6b/?utm_source=claude_desktop",
                    "authors": "Thanumalayan Sankaranarayana Pillai et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "What did the SQL normal-form work establish?": [
        {
            "area": "databases",
            "claimId": "databases-47",
            "claim": "Classical normalisation theory assumes no duplicates and no nulls, so it does not fit real SQL data, and some SQL schemas cannot be brought into Boyce-Codd normal form",
            "grade": "moderate",
            "boundary": "A theoretical result about SQL semantics with duplicates and nulls, with experiments on real datasets",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "SQL Schema Design: Foundations, Normal Forms, and Normalization",
                    "url": "https://consensus.app/papers/details/89d8ae4aa2075a11a53eb45b87d92926/?utm_source=claude_desktop",
                    "authors": "Henning Köhler et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did the stability study attribute them to?": [
        {
            "area": "databases",
            "claimId": "databases-66",
            "claim": "LSM-based engines suffer write stalls and large performance variance from the mismatch between fast in-memory writes and slow background I/O",
            "grade": "moderate",
            "boundary": "Apache AsterixDB with a two-phase experimental method; various LSM designs and merge schedulers",
            "role": "key",
            "sources": [
                {
                    "n": 73,
                    "title": "On Performance Stability in LSM-based Storage Systems",
                    "url": "https://consensus.app/papers/details/4bf9ebd4b5c15fca9e68bcd3d42051ff/?utm_source=claude_desktop",
                    "authors": "Chen Luo et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What did the study of collateral evolution measure?": [
        {
            "area": "databases",
            "claimId": "databases-30",
            "claim": "Evolving an application separately from its database or its storage format causes data loss, program failure or degraded performance",
            "grade": "moderate",
            "boundary": "Two open-source applications and three database file formats, 2009",
            "role": "key",
            "sources": [
                {
                    "n": 34,
                    "title": "Collateral evolution of applications and databases",
                    "url": "https://consensus.app/papers/details/7585395fb9c25dcc89c95bc4beb135b6/?utm_source=claude_desktop",
                    "authors": "Dien-Yen Lin et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What did the study of ten such projects trace instead?": [
        {
            "area": "databases",
            "claimId": "databases-51",
            "claim": "Application developers building on schema-free NoSQL stores still carry an implicit schema, and its design and evolution can be extracted from their code",
            "grade": "moderate",
            "boundary": "Ten Java projects using object-NoSQL mappers; the schema is inferred from code, not declared",
            "role": "key",
            "sources": [
                {
                    "n": 53,
                    "title": "An Empirical Study on the Design and Evolution of NoSQL Database Schemas",
                    "url": "https://consensus.app/papers/details/9c090aa6e4705239805f119a038fb16f/?utm_source=claude_desktop",
                    "authors": "Stefanie Scherzinger et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What did the suboptimality model suggest exists?": [
        {
            "area": "databases",
            "claimId": "databases-69",
            "claim": "The prevalence of empirically suboptimal plans correlates with the number of operators an engine supports, across four engines and over a million executions",
            "grade": "moderate",
            "boundary": "Four engines, thousands of queries and over a million executions; a correlational and structural-equation model, not an experiment on operator count",
            "role": "key",
            "sources": [
                {
                    "n": 79,
                    "title": "Identifying the Root Causes of DBMS Suboptimality",
                    "url": "https://consensus.app/papers/details/d81d280aa8e05d9099a774fb815fc973/?utm_source=claude_desktop",
                    "authors": "Sabah Currim et al.",
                    "year": 2024
                },
                {
                    "n": 80,
                    "title": "Have query optimizers hit the wall?",
                    "url": "https://consensus.app/papers/details/90931134987558ca8a3c7006970306f5/?utm_source=claude_desktop",
                    "authors": "R. Snodgrass et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the tail-latency study demonstrate?": [
        {
            "area": "databases",
            "claimId": "databases-70",
            "claim": "Java-based benchmark harnesses distort tail-latency observations, and the usual focus on throughput hides it",
            "grade": "moderate",
            "boundary": "Java-based benchmarking harnesses; a demonstration rather than a survey",
            "role": "key",
            "sources": [
                {
                    "n": 81,
                    "title": "Tell-Tale Tail Latencies: Pitfalls and Perils in Database Benchmarking",
                    "url": "https://consensus.app/papers/details/fcc74cc38d5152679065bdf98678380c/?utm_source=claude_desktop",
                    "authors": "Michael Fruth et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the tool study offer for that case?": [
        {
            "area": "databases",
            "claimId": "databases-31",
            "claim": "Queries built at runtime through string concatenation or an ORM make adapting the program to a schema change harder, and the inconsistencies that result cause program failures",
            "grade": "moderate",
            "boundary": "Three real Java systems using JDBC, Hibernate and JPA",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Detecting and Preventing Program Inconsistencies under Database Schema Evolution",
                    "url": "https://consensus.app/papers/details/96c8e6fc024f580c9241b42c7123c94b/?utm_source=claude_desktop",
                    "authors": "L. Meurice et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What did the tooling research call this process?": [
        {
            "area": "databases",
            "claimId": "databases-63",
            "claim": "Schema evolution remains error-prone and time-consuming for lack of tooling: Wikipedia alone went through more than 170 schema versions, and 15 evolution histories hold almost 2,000 schema changes",
            "grade": "moderate",
            "boundary": "Wikipedia and public scientific databases [70]; 15 evolution histories and almost 2,000 steps [69]",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Automating the database schema evolution process",
                    "url": "https://consensus.app/papers/details/9ee745b919db5de197c796c16849f6fc/?utm_source=claude_desktop",
                    "authors": "C. Curino et al.",
                    "year": 2013
                },
                {
                    "n": 70,
                    "title": "Graceful database schema evolution: the PRISM workbench",
                    "url": "https://consensus.app/papers/details/6315b72fad615acc88849e95f73c716a/?utm_source=claude_desktop",
                    "authors": "C. Curino et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "What did the TPC-C configuration study measure changing?": [
        {
            "area": "databases",
            "claimId": "databases-17",
            "claim": "ORM configuration changes both performance and energy consumption on a TPC-C workload, so the default configuration is not the efficient one",
            "grade": "moderate",
            "boundary": "Java ORM frameworks on an ORM port of TPC-C, measuring execution time, memory and energy",
            "role": "key",
            "sources": [
                {
                    "n": 19,
                    "title": "Understanding the Performance-Energy Tradeoffs of Object-Relational Mapping Frameworks",
                    "url": "https://consensus.app/papers/details/3aaedb8b16ef59099846e2221c14aa11/?utm_source=claude_desktop",
                    "authors": "Alexandre Bonvoisin et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What did the tuning inquiry measure over expert configuration?": [
        {
            "area": "databases",
            "claimId": "databases-127",
            "claim": "Machine-learned configuration tuning improved an enterprise Oracle installation by 45 percent over its enterprise-grade configuration on a real workload trace, and earlier evaluations on synthetic workloads overstated the room to tune",
            "grade": "moderate",
            "boundary": "One enterprise database application on Oracle through the OtterTune service, three algorithms [133]",
            "role": "key",
            "sources": [
                {
                    "n": 133,
                    "title": "An Inquiry into Machine Learning-based Automatic Configuration Tuning Services on Real-World Database Management Systems",
                    "url": "https://consensus.app/papers/details/66e9f28fb339569aa93adfd0cae0568a/?utm_source=claude_desktop",
                    "authors": "Dongsheng Yang et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What did the two workloads show?": [
        {
            "area": "databases",
            "claimId": "databases-58",
            "claim": "On disk, the B+-tree performs well across workload types and datasets, and a learned index beats it only on a specific workload",
            "grade": "moderate",
            "boundary": "Four learned indexes against the B+-tree on disk, across workload types and datasets, 2023",
            "role": "key",
            "sources": [
                {
                    "n": 64,
                    "title": "Updatable Learned Indexes Meet Disk-Resident DBMS - From Evaluations to Design Choices",
                    "url": "https://consensus.app/papers/details/b56531121aec5c5d977dca60d1b5c96f/?utm_source=claude_desktop",
                    "authors": "Hai Lan et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did the zero-downtime tool avoid doing?": [
        {
            "area": "databases",
            "claimId": "databases-59",
            "claim": "A schema change that needs a full table lock can be run with zero downtime by keeping both schema versions live and migrating the data underneath, at acceptable overhead, across 95 industrial evolution scenarios",
            "grade": "moderate",
            "boundary": "19 synthetic and 95 industrial evolution scenarios on the QuantumDB prototype, 2017 [65]; the shortcomings of earlier tools, avoidable downtime and no foreign key support, are in the workshop version [140]",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Zero-Downtime SQL Database Schema Evolution for Continuous Deployment",
                    "url": "https://consensus.app/papers/details/7507d48ed2b456b3b9a213c3a925a3e3/?utm_source=claude_desktop",
                    "authors": "M. D. Jong et al.",
                    "year": 2017
                },
                {
                    "n": 140,
                    "title": "Continuous Deployment and Schema Evolution in SQL Databases",
                    "url": "https://consensus.app/papers/details/92b7c8bc3e3e5819a78f5444e6ab09fb/?utm_source=claude_desktop",
                    "authors": "M. D. Jong et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What did they redesign to achieve that?": [
        {
            "area": "databases",
            "claimId": "databases-62",
            "claim": "Synchronising a schema change with concurrent queries can leave data inaccessible for minutes or hours under long-running queries, and versioning the metadata removes the synchronisation",
            "grade": "moderate",
            "boundary": "Azure SQL Database. The minutes-to-hours inaccessibility is the vendor's own account of the prior behaviour",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "MD-MVCC: Multi-version Concurrency Control for Schema Changes in Azure SQL Database",
                    "url": "https://consensus.app/papers/details/f41a395e1f4c5694842ec84ecd26c813/?utm_source=claude_desktop",
                    "authors": "Panagiotis Antonopoulos et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did three industrial cases measure?": [
        {
            "area": "databases",
            "claimId": "databases-124",
            "claim": "Introducing continuous integration and deployment for database applications reduced failed deployments, improved their stability and raised the number of deployments in three industrial cases, and developers reported lower cognitive load",
            "grade": "moderate",
            "boundary": "Three industrial cases at one consultancy, reported twice by the same group [138][139]. Fixed release windows are what the finding questions",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "On the importance of CI/CD practices for database applications",
                    "url": "https://consensus.app/papers/details/b9d9e0482c0a5dd2a34e48c54caa0338/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2024
                },
                {
                    "n": 139,
                    "title": "Measuring the Benefits of CI/CD Practices for Database Application Development",
                    "url": "https://consensus.app/papers/details/1aad60920f2454f388c5440ad4fd3985/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What did three relational servers measure?": [
        {
            "area": "databases",
            "claimId": "databases-43",
            "claim": "In decision-support databases the extra volume from a lower normal form costs more than the reduced joins save, even for small databases, on three relational servers",
            "grade": "moderate",
            "boundary": "A decision-support (read-heavy) database on three relational servers; not a transactional workload",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "The effects of database normalization on decision support system performance",
                    "url": "https://consensus.app/papers/details/8431d29fe5645ca99194b6e84022e6a9/?utm_source=claude_desktop",
                    "authors": "Marin Fotache et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did three servers do to that consensus?": [
        {
            "area": "databases",
            "claimId": "databases-43",
            "claim": "In decision-support databases the extra volume from a lower normal form costs more than the reduced joins save, even for small databases, on three relational servers",
            "grade": "moderate",
            "boundary": "A decision-support (read-heavy) database on three relational servers; not a transactional workload",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "The effects of database normalization on decision support system performance",
                    "url": "https://consensus.app/papers/details/8431d29fe5645ca99194b6e84022e6a9/?utm_source=claude_desktop",
                    "authors": "Marin Fotache et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-77",
            "claim": "Denormalising a schema always makes reads faster",
            "grade": "folklore",
            "boundary": "The stated reason for most denormalisation. [47], [48] and [49] each measured the redundancy penalty outrunning the join saving; only [50] found the belief holding, and it did not report the buffer-pool boundary",
            "role": "distractor",
            "sources": []
        }
    ],
    "What did three servers measure for reports?": [
        {
            "area": "databases",
            "claimId": "databases-43",
            "claim": "In decision-support databases the extra volume from a lower normal form costs more than the reduced joins save, even for small databases, on three relational servers",
            "grade": "moderate",
            "boundary": "A decision-support (read-heavy) database on three relational servers; not a transactional workload",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "The effects of database normalization on decision support system performance",
                    "url": "https://consensus.app/papers/details/8431d29fe5645ca99194b6e84022e6a9/?utm_source=claude_desktop",
                    "authors": "Marin Fotache et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did three servers measure on such databases?": [
        {
            "area": "databases",
            "claimId": "databases-43",
            "claim": "In decision-support databases the extra volume from a lower normal form costs more than the reduced joins save, even for small databases, on three relational servers",
            "grade": "moderate",
            "boundary": "A decision-support (read-heavy) database on three relational servers; not a transactional workload",
            "role": "key",
            "sources": [
                {
                    "n": 47,
                    "title": "The effects of database normalization on decision support system performance",
                    "url": "https://consensus.app/papers/details/8431d29fe5645ca99194b6e84022e6a9/?utm_source=claude_desktop",
                    "authors": "Marin Fotache et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What did tuners gain over defaults on benchmarks?": [
        {
            "area": "databases",
            "claimId": "databases-128",
            "claim": "Engine defaults leave large performance unclaimed: automated tuners reached 40 to 44 percent over default MySQL and PostgreSQL configurations on benchmark workloads, and 30 percent over the best prior tuner",
            "grade": "moderate",
            "boundary": "TPC-C and TPC-H on PostgreSQL and MySQL [134][135]. Benchmarks, and the gains are against defaults tuned for compatibility",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "GPTuner: A Manual-Reading Database Tuning System via GPT-Guided Bayesian Optimization",
                    "url": "https://consensus.app/papers/details/9112f77e13e55c0ab05375f437ae8c73/?utm_source=claude_desktop",
                    "authors": "Jiale Lao et al.",
                    "year": 2023
                },
                {
                    "n": 135,
                    "title": "DemoTuner: Automatic Performance Tuning for Database Management Systems Based on Demonstration Reinforcement Learning",
                    "url": "https://consensus.app/papers/details/3252c50ba0c0540d854aeeb11b8c798e/?utm_source=claude_desktop",
                    "authors": "Hui Dou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did tuners gain over those defaults?": [
        {
            "area": "databases",
            "claimId": "databases-128",
            "claim": "Engine defaults leave large performance unclaimed: automated tuners reached 40 to 44 percent over default MySQL and PostgreSQL configurations on benchmark workloads, and 30 percent over the best prior tuner",
            "grade": "moderate",
            "boundary": "TPC-C and TPC-H on PostgreSQL and MySQL [134][135]. Benchmarks, and the gains are against defaults tuned for compatibility",
            "role": "key",
            "sources": [
                {
                    "n": 134,
                    "title": "GPTuner: A Manual-Reading Database Tuning System via GPT-Guided Bayesian Optimization",
                    "url": "https://consensus.app/papers/details/9112f77e13e55c0ab05375f437ae8c73/?utm_source=claude_desktop",
                    "authors": "Jiale Lao et al.",
                    "year": 2023
                },
                {
                    "n": 135,
                    "title": "DemoTuner: Automatic Performance Tuning for Database Management Systems Based on Demonstration Reinforcement Learning",
                    "url": "https://consensus.app/papers/details/3252c50ba0c0540d854aeeb11b8c798e/?utm_source=claude_desktop",
                    "authors": "Hui Dou et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What did wider rows do to page density?": [
        {
            "area": "databases",
            "claimId": "databases-45",
            "claim": "Full denormalisation degraded PostgreSQL read performance by 1.95x to 2.91x on TPC-H queries, because wider rows cut page density and multiplied block reads, while composite indexes on the normalised schema matched or beat both",
            "grade": "moderate",
            "boundary": "PostgreSQL 15 row store, six TPC-H queries, scale factors 0.1 to 5, default 4MB work_mem. The wider table exceeded the shared buffer pool",
            "role": "key",
            "sources": [
                {
                    "n": 49,
                    "title": "Read Fast, Write Carefully: Empirical Evidence on the Performance Trade-Offs of Denormalization in PostgreSQL under TPC-H Workloads",
                    "url": "https://consensus.app/papers/details/8a699cf6241c5817a154f59a96051e9c/?utm_source=claude_desktop",
                    "authors": "L. Mendonça et al.",
                    "year": 2026
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-77",
            "claim": "Denormalising a schema always makes reads faster",
            "grade": "folklore",
            "boundary": "The stated reason for most denormalisation. [47], [48] and [49] each measured the redundancy penalty outrunning the join saving; only [50] found the belief holding, and it did not report the buffer-pool boundary",
            "role": "distractor",
            "sources": []
        }
    ],
    "What do most real tables declare?": [
        {
            "area": "databases",
            "claimId": "databases-50",
            "claim": "Across 221,171 real schemas on GitHub, 1.7 million tables carry about 700 thousand foreign key relationships, so most tables declare none",
            "grade": "moderate",
            "boundary": "221,171 schemas from SQL files on GitHub. A count of declared relationships, not of intended ones",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "SchemaPile: A Large Collection of Relational Database Schemas",
                    "url": "https://consensus.app/papers/details/ca686c77641f55629fee63d7eeb8f7bf/?utm_source=claude_desktop",
                    "authors": "Till Döhmen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What do practitioners report about NULL in practice?": [
        {
            "area": "databases",
            "claimId": "databases-101",
            "claim": "SQL's treatment of NULL causes multiple distinct problems in everyday use according to a survey of database practitioners, and humans find the outcome of a test hard to predict when NULL meets a foreign key or a CHECK constraint",
            "grade": "moderate",
            "boundary": "A practitioner survey on null usage [103] and a human study of 96 generated schema tests [104]. The survey also finds foundational null research aimed at problems of limited practical relevance",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Troubles with Nulls, Views from the Users",
                    "url": "https://consensus.app/papers/details/d079f85c996c5d41bbb17cdf5cc8f659/?utm_source=claude_desktop",
                    "authors": "Etienne Toussaint et al.",
                    "year": 2022
                },
                {
                    "n": 104,
                    "title": "What Factors Make SQL Test Cases Understandable for Testers? A Human Study of Automated Test Data Generation Techniques",
                    "url": "https://consensus.app/papers/details/aad88b43084d57359cc56ac0ecb20dd2/?utm_source=claude_desktop",
                    "authors": "Abdullah Alsharif et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What do practitioners report about such assumptions?": [
        {
            "area": "databases",
            "claimId": "databases-101",
            "claim": "SQL's treatment of NULL causes multiple distinct problems in everyday use according to a survey of database practitioners, and humans find the outcome of a test hard to predict when NULL meets a foreign key or a CHECK constraint",
            "grade": "moderate",
            "boundary": "A practitioner survey on null usage [103] and a human study of 96 generated schema tests [104]. The survey also finds foundational null research aimed at problems of limited practical relevance",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Troubles with Nulls, Views from the Users",
                    "url": "https://consensus.app/papers/details/d079f85c996c5d41bbb17cdf5cc8f659/?utm_source=claude_desktop",
                    "authors": "Etienne Toussaint et al.",
                    "year": 2022
                },
                {
                    "n": 104,
                    "title": "What Factors Make SQL Test Cases Understandable for Testers? A Human Study of Automated Test Data Generation Techniques",
                    "url": "https://consensus.app/papers/details/aad88b43084d57359cc56ac0ecb20dd2/?utm_source=claude_desktop",
                    "authors": "Abdullah Alsharif et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What do these techniques change?": [
        {
            "area": "databases",
            "claimId": "databases-08",
            "claim": "Adaptive joins and bitmap filtering reduce the latency cost of a bad plan, so the sensitivity of plan quality to cardinality error depends on the engine's execution techniques",
            "grade": "moderate",
            "boundary": "Microsoft SQL Server with bitmap filtering and adaptive join, on complex queries with group-by, outer joins and subqueries; row and column stores. Other engines lack these techniques",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Analyzing the Impact of Cardinality Estimation on Execution Plans in Microsoft SQL Server",
                    "url": "https://consensus.app/papers/details/d62b0642a3495590ac38fd13a03f6742/?utm_source=claude_desktop",
                    "authors": "Kukjin Lee et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does batching those into one query buy?": [
        {
            "area": "databases",
            "claimId": "databases-11",
            "claim": "The N+1 query pattern is prevalent in ORM applications, and batching the N queries into one improves performance by up to 7.67x, with the gain growing as the database grows",
            "grade": "moderate",
            "boundary": "Eight JavaScript projects on the Sequelize ORM, 44 N+1 pairs. The 7.67x and 38.58x are maxima at growing database sizes",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "reformulator: Automated Refactoring of the N+1 Problem in Database-Backed Applications",
                    "url": "https://consensus.app/papers/details/05c05083c0555579b2312b490a8b5833/?utm_source=claude_desktop",
                    "authors": "Alexi Turcotte et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What does contention-aware granting change?": [
        {
            "area": "databases",
            "claimId": "databases-117",
            "claim": "Which waiting transaction is granted a contended lock first matters: contention-aware scheduling cut overall transaction latency by up to 300 times against the first-in-first-out default, and the simpler variant became MySQL's default scheduler",
            "grade": "moderate",
            "boundary": "TPC-C and a microbenchmark on one popular engine; LDSF shipped as the default in MySQL 8.0.3 and later [125]",
            "role": "key",
            "sources": [
                {
                    "n": 125,
                    "title": "Contention-Aware Lock Scheduling for Transactional Databases",
                    "url": "https://consensus.app/papers/details/2cdaf53ef9a25227bb51c51a96b09c09/?utm_source=claude_desktop",
                    "authors": "Boyu Tian et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What does each abort waste?": [
        {
            "area": "databases",
            "claimId": "databases-19",
            "claim": "Removing eighteen deadlocks found in two ORM-based e-commerce applications improved throughput by up to 39.5x",
            "grade": "moderate",
            "boundary": "Two open-source Java e-commerce applications (Broadleaf, Shopizer); the 39.5x is the larger of the two",
            "role": "key",
            "sources": [
                {
                    "n": 21,
                    "title": "Database Deadlock Diagnosis for Large-Scale ORM-Based Web Applications",
                    "url": "https://consensus.app/papers/details/f0fdc4c7562a5eaf9a2eb930fe625aec/?utm_source=claude_desktop",
                    "authors": "Zhiyuan Dong et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does each new index cost?": [
        {
            "area": "databases",
            "claimId": "databases-57",
            "claim": "An index costs 5 to 15 percent additional storage and imposes maintenance work on every change to the indexed table, which is why index tuning has to estimate maintenance cost for write-heavy workloads",
            "grade": "moderate",
            "boundary": "[63] states the storage overhead as background from prior work; [62] measures maintenance cost on openGauss for high-write ratios",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "AutoIndex: An Incremental Index Management System for Dynamic Workloads",
                    "url": "https://consensus.app/papers/details/3268b1b686de55abb6012cb1944e3ab7/?utm_source=claude_desktop",
                    "authors": "Xuanhe Zhou et al.",
                    "year": 2022
                },
                {
                    "n": 63,
                    "title": "Two Birds, One Stone: A Fast, yet Lightweight, Indexing Scheme for Modern Database Systems",
                    "url": "https://consensus.app/papers/details/b59b074239b158258a8cc5dbdcd6ea59/?utm_source=claude_desktop",
                    "authors": "Jia Yu et al.",
                    "year": 2016
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-74",
            "claim": "An index is free: it speeds up reads and costs nothing on writes",
            "grade": "folklore",
            "boundary": "The belief behind index abuse, the most frequent schema smell in [57]. [62] and [63] measure the storage and maintenance cost, and [60] found a 60 percent space reclamation potential in unused indexes",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does that do when the schema changes?": [
        {
            "area": "databases",
            "claimId": "databases-31",
            "claim": "Queries built at runtime through string concatenation or an ORM make adapting the program to a schema change harder, and the inconsistencies that result cause program failures",
            "grade": "moderate",
            "boundary": "Three real Java systems using JDBC, Hibernate and JPA",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Detecting and Preventing Program Inconsistencies under Database Schema Evolution",
                    "url": "https://consensus.app/papers/details/96c8e6fc024f580c9241b42c7123c94b/?utm_source=claude_desktop",
                    "authors": "L. Meurice et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does that imply for bad plans?": [
        {
            "area": "databases",
            "claimId": "databases-08",
            "claim": "Adaptive joins and bitmap filtering reduce the latency cost of a bad plan, so the sensitivity of plan quality to cardinality error depends on the engine's execution techniques",
            "grade": "moderate",
            "boundary": "Microsoft SQL Server with bitmap filtering and adaptive join, on complex queries with group-by, outer joins and subqueries; row and column stores. Other engines lack these techniques",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Analyzing the Impact of Cardinality Estimation on Execution Plans in Microsoft SQL Server",
                    "url": "https://consensus.app/papers/details/d62b0642a3495590ac38fd13a03f6742/?utm_source=claude_desktop",
                    "authors": "Kukjin Lee et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What does that most likely mean?": [
        {
            "area": "databases",
            "claimId": "databases-52",
            "claim": "SQL code smells are prevalent and persistent in data-intensive projects: across 150 projects they are introduced early, left unfixed, and associated with bugs more weakly than traditional smells",
            "grade": "moderate",
            "boundary": "150 open-source data-intensive projects [56]; a large collection of open-source queries for prevalence [59]. Weak association with bugs is a finding about correlation, not harmlessness",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "On the Prevalence, Impact, and Evolution of SQL Code Smells in Data-Intensive Systems",
                    "url": "https://consensus.app/papers/details/8bf189b2b1d258669071a5de951379cf/?utm_source=claude_desktop",
                    "authors": "B. Muse et al.",
                    "year": 2020
                },
                {
                    "n": 59,
                    "title": "SQLCheck: Automated Detection and Diagnosis of SQL Anti-Patterns",
                    "url": "https://consensus.app/papers/details/56c687cdb3245d60ac8060590b4f9b3c/?utm_source=claude_desktop",
                    "authors": "Visweswara Sai Prashanth Dintyala et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does that multiplication assume?": [
        {
            "area": "databases",
            "claimId": "databases-02",
            "claim": "Every industrial cardinality estimator routinely produces large errors on join-crossing correlated predicates; table sampling solves the single-table case only",
            "grade": "moderate",
            "boundary": "Industrial estimators as of 2015 to 2017, on join-crossing correlated predicates. Sampling fixes single-table selectivity only [2]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What does that predict about plan quality?": [
        {
            "area": "databases",
            "claimId": "databases-06",
            "claim": "Estimation accuracy measured by q-error does not predict plan quality: an estimator with worse accuracy can produce cheaper plans and faster runtimes",
            "grade": "moderate",
            "boundary": "STATS-CEB and CEB on PostgreSQL. q-error is the accuracy metric; P-Error [4] and Flow-Loss [9] are the alternatives that track plan quality",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Cardinality Estimation in DBMS: A Comprehensive Benchmark Evaluation",
                    "url": "https://consensus.app/papers/details/6a012ab24f075ef5825d9c06cf6c3467/?utm_source=claude_desktop",
                    "authors": "Yuxing Han et al.",
                    "year": 2021
                },
                {
                    "n": 9,
                    "title": "Flow-Loss: Learning Cardinality Estimates That Matter",
                    "url": "https://consensus.app/papers/details/88aec190383152c9b74c44fdf22c46e9/?utm_source=claude_desktop",
                    "authors": "Parimarjan Negi et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-76",
            "claim": "A more accurate cardinality estimator always produces a better plan",
            "grade": "folklore",
            "boundary": "The assumption behind ranking estimators by q-error. [4] and [9] show an estimator with worse accuracy producing cheaper plans and faster runtimes",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the constraint actually guarantee?": [
        {
            "area": "databases",
            "claimId": "databases-102",
            "claim": "A UNIQUE constraint over nullable columns guarantees uniqueness only for rows with no null in those columns, so it is a possible key and not a certain one, and certain keys with nulls do occur in real databases",
            "grade": "moderate",
            "boundary": "A semantic result about the SQL standard with experiments on real-world tables [105]",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Possible and Certain SQL Key",
                    "url": "https://consensus.app/papers/details/7a23a9a0e5695f0985e5b25dda86f880/?utm_source=claude_desktop",
                    "authors": "Henning Köhler et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What does the database return?": [
        {
            "area": "databases",
            "claimId": "databases-105",
            "claim": "Omitting a join clause returns an answer that is wrong without any error, and four cognitive causes were confirmed experimentally: working-memory load from intervening clauses, no cue in the problem statement, reuse of the single-table procedure, and never learning the procedure",
            "grade": "moderate",
            "boundary": "A 1995 experiment with a GOMS model of query writing [112]; still the clearest account of why the error recurs",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "User errors in database query composition",
                    "url": "https://consensus.app/papers/details/62fafde4b2225d359e4bc5d75c752035/?utm_source=claude_desktop",
                    "authors": "J. Smelcer",
                    "year": 1995
                }
            ]
        }
    ],
    "What does the older engine risk here?": [
        {
            "area": "databases",
            "claimId": "databases-32",
            "claim": "Blocking schema-change operations were very common across 1,499 changes over six years in one industrial system, and not all of them caused observable downtime",
            "grade": "moderate",
            "boundary": "One Brazilian industrial system, 1,499 atomic changes over six years, zero citations. Whether a blocking operation caused downtime was inferred, not measured directly",
            "role": "key",
            "sources": [
                {
                    "n": 36,
                    "title": "Assessing the Occurrence of Blocking Operations in Database Schema Evolution: A Case Study",
                    "url": "https://consensus.app/papers/details/cc1224dc92495a57bdcaa54649ef398f/?utm_source=claude_desktop",
                    "authors": "W. Lawrence et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "What does the open transaction do to vacuum?": [
        {
            "area": "databases",
            "claimId": "databases-23",
            "claim": "One long-running transaction stops multi-version garbage collection from reclaiming old versions, and the latest MySQL and PostgreSQL are still vulnerable to it",
            "grade": "moderate",
            "boundary": "In-memory protocols under CCBench at 224 threads [25]; MySQL 8.0 and PostgreSQL 12 on disk [26]; out-of-memory snapshot isolation where one long query collapses throughput [91]",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "An analysis of concurrency control protocols for in-memory databases with CCBench",
                    "url": "https://consensus.app/papers/details/529f9554c59154059493a9136e044ba8/?utm_source=claude_desktop",
                    "authors": "Takayuki Tanabe et al.",
                    "year": 2020
                },
                {
                    "n": 26,
                    "title": "Long-lived Transactions Made Less Harmful",
                    "url": "https://consensus.app/papers/details/1f5943e4ae9654078be90595d285799c/?utm_source=claude_desktop",
                    "authors": "Jong-Bin Kim et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What does the review literature say that proves?": [
        {
            "area": "databases",
            "claimId": "databases-67",
            "claim": "Published engine benchmarks are usually run in ways that do not reflect real use and are reported in too little detail to replicate, and small changes to settings reverse their conclusions",
            "grade": "strong",
            "boundary": "A systematic review of DBMS performance comparisons [76]; a study of common benchmarking pitfalls with mock benchmarks [75]; eleven works reproduced under TPC-C and YCSB with settings varied [77]",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Fair Benchmarking Considered Difficult: Common Pitfalls In Database Performance Testing",
                    "url": "https://consensus.app/papers/details/4f1b6f16566159a7b7eaa1580de7b117/?utm_source=claude_desktop",
                    "authors": "Mark Raasveldt et al.",
                    "year": 2018
                },
                {
                    "n": 76,
                    "title": "Database management system performance comparisons: A systematic literature review",
                    "url": "https://consensus.app/papers/details/e51f6332554759e38eb95104dc114ec5/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus",
                    "year": 2023
                },
                {
                    "n": 77,
                    "title": "A Study of Database Performance Sensitivity to Experiment Settings",
                    "url": "https://consensus.app/papers/details/0fbfc4d8a55e50a0aa402dea4438a052/?utm_source=claude_desktop",
                    "authors": "Yang Wang et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-85",
            "claim": "A published benchmark comparing engines tells you which engine is faster for your workload",
            "grade": "folklore",
            "boundary": "[76] finds the comparisons run in ways that do not reflect real use, and [77] finds their conclusions reverse under different settings",
            "role": "distractor",
            "sources": []
        }
    ],
    "What does the theory assume that SQL breaks?": [
        {
            "area": "databases",
            "claimId": "databases-47",
            "claim": "Classical normalisation theory assumes no duplicates and no nulls, so it does not fit real SQL data, and some SQL schemas cannot be brought into Boyce-Codd normal form",
            "grade": "moderate",
            "boundary": "A theoretical result about SQL semantics with duplicates and nulls, with experiments on real datasets",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "SQL Schema Design: Foundations, Normal Forms, and Normalization",
                    "url": "https://consensus.app/papers/details/89d8ae4aa2075a11a53eb45b87d92926/?utm_source=claude_desktop",
                    "authors": "Henning Köhler et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What does the unused index still pay?": [
        {
            "area": "databases",
            "claimId": "databases-55",
            "claim": "Continuous automatic index management on customer workloads found a 15 percent performance gain and a 60 percent space reclamation potential from dropping unused indexes",
            "grade": "moderate",
            "boundary": "Oracle 19c and Autonomous Database, on customer and public workloads. The 60 percent is potential, not realised",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Automatic Indexing in Oracle",
                    "url": "https://consensus.app/papers/details/4dd1e9ed80cd537fb354eeff2440a2e4/?utm_source=claude_desktop",
                    "authors": "Sunil Chakkappen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What effect did such complexity have on the writers?": [
        {
            "area": "databases",
            "claimId": "databases-107",
            "claim": "SQL writers hinder themselves with self-inflicted complexity: unnecessary elements, over-used brackets and nesting, and incremental building on top of a persistent error",
            "grade": "moderate",
            "boundary": "8,000 intermediate and final student attempts at six exercises, analysed for correctness, execution order, edit distance and intricacy [113]",
            "role": "key",
            "sources": [
                {
                    "n": 113,
                    "title": "So many brackets! An analysis of how SQL learners (mis)manage complexity during query formulation",
                    "url": "https://consensus.app/papers/details/398c957f07b350e4a95bee6fd76b4508/?utm_source=claude_desktop",
                    "authors": "D. Miedema et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What else did SQL Server measurements show helps?": [
        {
            "area": "databases",
            "claimId": "databases-08",
            "claim": "Adaptive joins and bitmap filtering reduce the latency cost of a bad plan, so the sensitivity of plan quality to cardinality error depends on the engine's execution techniques",
            "grade": "moderate",
            "boundary": "Microsoft SQL Server with bitmap filtering and adaptive join, on complex queries with group-by, outer joins and subqueries; row and column stores. Other engines lack these techniques",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Analyzing the Impact of Cardinality Estimation on Execution Plans in Microsoft SQL Server",
                    "url": "https://consensus.app/papers/details/d62b0642a3495590ac38fd13a03f6742/?utm_source=claude_desktop",
                    "authors": "Kukjin Lee et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What explained much of the difference?": [
        {
            "area": "databases",
            "claimId": "databases-22",
            "claim": "Implementation choices unrelated to the concurrency control protocol explain much of the reported performance difference between optimistic and multi-version control",
            "grade": "moderate",
            "boundary": "Main-memory multicore, TPC-C at varying contention. About basis factors in implementations, not about disk engines",
            "role": "key",
            "sources": [
                {
                    "n": 24,
                    "title": "Opportunities for optimism in contended main-memory multicore transactions",
                    "url": "https://consensus.app/papers/details/6cc5fb0dcc8259e2ad48901f5a70af32/?utm_source=claude_desktop",
                    "authors": "Yihe Huang et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What explains the runtime gap?": [
        {
            "area": "databases",
            "claimId": "databases-06",
            "claim": "Estimation accuracy measured by q-error does not predict plan quality: an estimator with worse accuracy can produce cheaper plans and faster runtimes",
            "grade": "moderate",
            "boundary": "STATS-CEB and CEB on PostgreSQL. q-error is the accuracy metric; P-Error [4] and Flow-Loss [9] are the alternatives that track plan quality",
            "role": "key",
            "sources": [
                {
                    "n": 4,
                    "title": "Cardinality Estimation in DBMS: A Comprehensive Benchmark Evaluation",
                    "url": "https://consensus.app/papers/details/6a012ab24f075ef5825d9c06cf6c3467/?utm_source=claude_desktop",
                    "authors": "Yuxing Han et al.",
                    "year": 2021
                },
                {
                    "n": 9,
                    "title": "Flow-Loss: Learning Cardinality Estimates That Matter",
                    "url": "https://consensus.app/papers/details/88aec190383152c9b74c44fdf22c46e9/?utm_source=claude_desktop",
                    "authors": "Parimarjan Negi et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-76",
            "claim": "A more accurate cardinality estimator always produces a better plan",
            "grade": "folklore",
            "boundary": "The assumption behind ranking estimators by q-error. [4] and [9] show an estimator with worse accuracy producing cheaper plans and faster runtimes",
            "role": "distractor",
            "sources": []
        }
    ],
    "What fraction of such cases had correctness issues?": [
        {
            "area": "databases",
            "claimId": "databases-113",
            "claim": "Every one of eight popular web applications coordinates some database operations in application code rather than in database transactions, up to sixteen times each; 71 of 91 such ad hoc transactions are critical and 53 have correctness issues, 33 confirmed by developers",
            "grade": "moderate",
            "boundary": "Eight popular open-source web applications [120], with the journal version [121] the same study. One research group",
            "role": "key",
            "sources": [
                {
                    "n": 120,
                    "title": "Ad Hoc Transactions in Web Applications: The Good, the Bad, and the Ugly",
                    "url": "https://consensus.app/papers/details/34c1a4e6db1959069a56fbf2f2e66304/?utm_source=claude_desktop",
                    "authors": "Chuzhe Tang et al.",
                    "year": 2022
                },
                {
                    "n": 121,
                    "title": "Ad Hoc Transactions through the Looking Glass: An Empirical Study of Application-Level Transactions in Web Applications",
                    "url": "https://consensus.app/papers/details/e25d30844f4e5372ba20c1bdfe0b0af7/?utm_source=claude_desktop",
                    "authors": "Zhaoguo Wang et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What happened on drives with built-in compression?": [
        {
            "area": "databases",
            "claimId": "databases-64",
            "claim": "On ordinary storage an LSM-tree has lower write amplification and space cost than a B-tree, and the gap closes on hardware with built-in transparent compression",
            "grade": "moderate",
            "boundary": "One commercial drive with built-in transparent compression against RocksDB; a B-tree redesigned for that hardware",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Closing the B-tree vs. LSM-tree Write Amplification Gap on Modern Storage Hardware with Built-in Transparent Compression",
                    "url": "https://consensus.app/papers/details/ccacf552425c59b8965bc2e3af27c28d/?utm_source=claude_desktop",
                    "authors": "Yifan Qiao et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-84",
            "claim": "An LSM-tree is always the better engine for writes and a B-tree for reads",
            "grade": "folklore",
            "boundary": "The received design rule. [71] closes the write-amplification gap on compressing hardware, and [73] and [66] record the write stalls the rule omits",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happened to most SQL smells?": [
        {
            "area": "databases",
            "claimId": "databases-52",
            "claim": "SQL code smells are prevalent and persistent in data-intensive projects: across 150 projects they are introduced early, left unfixed, and associated with bugs more weakly than traditional smells",
            "grade": "moderate",
            "boundary": "150 open-source data-intensive projects [56]; a large collection of open-source queries for prevalence [59]. Weak association with bugs is a finding about correlation, not harmlessness",
            "role": "key",
            "sources": [
                {
                    "n": 56,
                    "title": "On the Prevalence, Impact, and Evolution of SQL Code Smells in Data-Intensive Systems",
                    "url": "https://consensus.app/papers/details/8bf189b2b1d258669071a5de951379cf/?utm_source=claude_desktop",
                    "authors": "B. Muse et al.",
                    "year": 2020
                },
                {
                    "n": 59,
                    "title": "SQLCheck: Automated Detection and Diagnosis of SQL Anti-Patterns",
                    "url": "https://consensus.app/papers/details/56c687cdb3245d60ac8060590b4f9b3c/?utm_source=claude_desktop",
                    "authors": "Visweswara Sai Prashanth Dintyala et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What happened to the LSM write-amplification advantage there?": [
        {
            "area": "databases",
            "claimId": "databases-64",
            "claim": "On ordinary storage an LSM-tree has lower write amplification and space cost than a B-tree, and the gap closes on hardware with built-in transparent compression",
            "grade": "moderate",
            "boundary": "One commercial drive with built-in transparent compression against RocksDB; a B-tree redesigned for that hardware",
            "role": "key",
            "sources": [
                {
                    "n": 71,
                    "title": "Closing the B-tree vs. LSM-tree Write Amplification Gap on Modern Storage Hardware with Built-in Transparent Compression",
                    "url": "https://consensus.app/papers/details/ccacf552425c59b8965bc2e3af27c28d/?utm_source=claude_desktop",
                    "authors": "Yifan Qiao et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-84",
            "claim": "An LSM-tree is always the better engine for writes and a B-tree for reads",
            "grade": "folklore",
            "boundary": "The received design rule. [71] closes the write-amplification gap on compressing hardware, and [73] and [66] record the write stalls the rule omits",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happened to transactional throughput in measurement?": [
        {
            "area": "databases",
            "claimId": "databases-90",
            "claim": "On a disk-resident MVCC engine, a single long-running query can collapse transactional throughput under existing commit protocols",
            "grade": "moderate",
            "boundary": "Out-of-memory (disk-resident) MVCC engines with existing commit protocols, measured before the paper's own techniques",
            "role": "key",
            "sources": [
                {
                    "n": 91,
                    "title": "Scalable and Robust Snapshot Isolation for High-Performance Storage Engines",
                    "url": "https://consensus.app/papers/details/f05fbce12cfc5c409908a6bf57070c2e/?utm_source=claude_desktop",
                    "authors": "Adnan Alhomssi et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What happened when eleven such works were re-run?": [
        {
            "area": "databases",
            "claimId": "databases-67",
            "claim": "Published engine benchmarks are usually run in ways that do not reflect real use and are reported in too little detail to replicate, and small changes to settings reverse their conclusions",
            "grade": "strong",
            "boundary": "A systematic review of DBMS performance comparisons [76]; a study of common benchmarking pitfalls with mock benchmarks [75]; eleven works reproduced under TPC-C and YCSB with settings varied [77]",
            "role": "key",
            "sources": [
                {
                    "n": 75,
                    "title": "Fair Benchmarking Considered Difficult: Common Pitfalls In Database Performance Testing",
                    "url": "https://consensus.app/papers/details/4f1b6f16566159a7b7eaa1580de7b117/?utm_source=claude_desktop",
                    "authors": "Mark Raasveldt et al.",
                    "year": 2018
                },
                {
                    "n": 76,
                    "title": "Database management system performance comparisons: A systematic literature review",
                    "url": "https://consensus.app/papers/details/e51f6332554759e38eb95104dc114ec5/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus",
                    "year": 2023
                },
                {
                    "n": 77,
                    "title": "A Study of Database Performance Sensitivity to Experiment Settings",
                    "url": "https://consensus.app/papers/details/0fbfc4d8a55e50a0aa402dea4438a052/?utm_source=claude_desktop",
                    "authors": "Yang Wang et al.",
                    "year": 2022
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-85",
            "claim": "A published benchmark comparing engines tells you which engine is faster for your workload",
            "grade": "folklore",
            "boundary": "[76] finds the comparisons run in ways that do not reflect real use, and [77] finds their conclusions reverse under different settings",
            "role": "distractor",
            "sources": []
        }
    ],
    "What happened when three teams automated them?": [
        {
            "area": "databases",
            "claimId": "databases-124",
            "claim": "Introducing continuous integration and deployment for database applications reduced failed deployments, improved their stability and raised the number of deployments in three industrial cases, and developers reported lower cognitive load",
            "grade": "moderate",
            "boundary": "Three industrial cases at one consultancy, reported twice by the same group [138][139]. Fixed release windows are what the finding questions",
            "role": "key",
            "sources": [
                {
                    "n": 138,
                    "title": "On the importance of CI/CD practices for database applications",
                    "url": "https://consensus.app/papers/details/b9d9e0482c0a5dd2a34e48c54caa0338/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2024
                },
                {
                    "n": 139,
                    "title": "Measuring the Benefits of CI/CD Practices for Database Application Development",
                    "url": "https://consensus.app/papers/details/1aad60920f2454f388c5440ad4fd3985/?utm_source=claude_desktop",
                    "authors": "Jasmin Fluri et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What happens to lock contention?": [
        {
            "area": "databases",
            "claimId": "databases-118",
            "claim": "Data contention grows with the square of the number of lock requests a transaction makes, so transactions minimise their lock requests, and blocking on conflicts puts an upper bound on throughput",
            "grade": "moderate",
            "boundary": "A 1985 analytic model validated by simulation for transactions of up to twenty locks [126]. The rule of thumb survives; the constants do not",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Locking performance in centralized databases",
                    "url": "https://consensus.app/papers/details/fd3f648aaa91550e9c59e0d26d141fdb/?utm_source=claude_desktop",
                    "authors": "Y. Tay et al.",
                    "year": 1985
                }
            ]
        }
    ],
    "What happens to other queries on that table meanwhile?": [
        {
            "area": "databases",
            "claimId": "databases-62",
            "claim": "Synchronising a schema change with concurrent queries can leave data inaccessible for minutes or hours under long-running queries, and versioning the metadata removes the synchronisation",
            "grade": "moderate",
            "boundary": "Azure SQL Database. The minutes-to-hours inaccessibility is the vendor's own account of the prior behaviour",
            "role": "key",
            "sources": [
                {
                    "n": 68,
                    "title": "MD-MVCC: Multi-version Concurrency Control for Schema Changes in Azure SQL Database",
                    "url": "https://consensus.app/papers/details/f41a395e1f4c5694842ec84ecd26c813/?utm_source=claude_desktop",
                    "authors": "Panagiotis Antonopoulos et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What happens to schema change rates after five years?": [
        {
            "area": "databases",
            "claimId": "databases-28",
            "claim": "Only a small number of 195 open-source projects evolve their schema and their code in sync; schema change comes early in a project's life and slows sharply after five years",
            "grade": "moderate",
            "boundary": "195 open-source projects with schema histories on GitHub; synchronicity defined with a bounded lag",
            "role": "key",
            "sources": [
                {
                    "n": 32,
                    "title": "Joint Source and Schema Evolution: Insights from a Study of 195 FOSS Projects",
                    "url": "https://consensus.app/papers/details/5f7a477a9ad2510aa1a3cfb551e2d42e/?utm_source=claude_desktop",
                    "authors": "Panos Vassiliadis et al.",
                    "year": 2023
                },
                {
                    "n": 33,
                    "title": "Profiles of Schema Evolution in Free Open Source Software Projects",
                    "url": "https://consensus.app/papers/details/a49051a189f9517d95387d842eeab652/?utm_source=claude_desktop",
                    "authors": "Panos Vassiliadis",
                    "year": 2021
                }
            ]
        }
    ],
    "What happens to those sizes?": [
        {
            "area": "databases",
            "claimId": "databases-71",
            "claim": "Thread-pool and connection-pool sizes significantly affect an n-tier application's performance at high utilisation, and a size that is right on one hardware configuration is over- or under-allocated on a slightly different one",
            "grade": "moderate",
            "boundary": "RUBBoS on an n-tier setup in the cloud [82]; TPC-W with request-wide connection caching [83]. Web application servers, not the engine alone",
            "role": "key",
            "sources": [
                {
                    "n": 82,
                    "title": "Optimizing N-Tier Application Scalability in the Cloud",
                    "url": "https://consensus.app/papers/details/8edfb74b3d7f5c3e893b2822e2b796cf/?utm_source=claude_desktop",
                    "authors": "Qingyang Wang et al.",
                    "year": 2019
                },
                {
                    "n": 83,
                    "title": "Optimizing utilization of resource pools in web application servers",
                    "url": "https://consensus.app/papers/details/cd56caefca555678beb36bf23d8a2479/?utm_source=claude_desktop",
                    "authors": "Alexander Totok et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "What happens under frequent data updates?": [
        {
            "area": "databases",
            "claimId": "databases-07",
            "claim": "Learned cardinality estimators are more accurate than histograms and sampling but cannot keep up with frequent data updates, and their errors become unpredictable when correlation, skew or domain size changes",
            "grade": "moderate",
            "boundary": "Five learned methods against eight traditional on four datasets, static then dynamic (frequent updates). As of 2020",
            "role": "key",
            "sources": [
                {
                    "n": 6,
                    "title": "Are We Ready For Learned Cardinality Estimation?",
                    "url": "https://consensus.app/papers/details/ee1617b8c68351f9bdff7e3adb89846f/?utm_source=claude_desktop",
                    "authors": "Xiaoying Wang et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What has most likely happened to the table?": [
        {
            "area": "databases",
            "claimId": "databases-98",
            "claim": "Fragmentation of an InnoDB table after heavy deletes, updates and out-of-order inserts slowed reads 2.5 to 3.5 times and writes 2 to 3 times, and OPTIMIZE TABLE restored 95 to 98 percent of the original performance",
            "grade": "moderate",
            "boundary": "MySQL 8.0 in Docker, one 500,000-row table, sysbench, zero citations. One measurement on one engine",
            "role": "key",
            "sources": [
                {
                    "n": 100,
                    "title": "Investigation of Data Fragmentation Impact on Read/Write Performance and Methods for Its Elimination in MySQL (InnoDB)",
                    "url": "https://consensus.app/papers/details/7e59b55f1bd45109858c071ff611a563/?utm_source=claude_desktop",
                    "authors": "Sergey Cherkasov et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What impact did estimates have without indexes?": [
        {
            "area": "databases",
            "claimId": "databases-04",
            "claim": "Without indexes, cardinality estimates have marginal impact on plan quality; with indexes, a wrong estimate picks the wrong physical operator even when the join order is right",
            "grade": "moderate",
            "boundary": "One study on JOB, arXiv with three citations. Non-indexed against indexed settings, and highly parallel main-memory engines where estimates matter less. Treat as one measurement",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Analyzing Query Optimizer Performance in the Presence and Absence of Cardinality Estimates",
                    "url": "https://consensus.app/papers/details/a5466fea328f53dfb1726810e76535b2/?utm_source=claude_desktop",
                    "authors": "Asoke Datta et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What improves?": [
        {
            "area": "databases",
            "claimId": "databases-08",
            "claim": "Adaptive joins and bitmap filtering reduce the latency cost of a bad plan, so the sensitivity of plan quality to cardinality error depends on the engine's execution techniques",
            "grade": "moderate",
            "boundary": "Microsoft SQL Server with bitmap filtering and adaptive join, on complex queries with group-by, outer joins and subqueries; row and column stores. Other engines lack these techniques",
            "role": "key",
            "sources": [
                {
                    "n": 5,
                    "title": "Analyzing the Impact of Cardinality Estimation on Execution Plans in Microsoft SQL Server",
                    "url": "https://consensus.app/papers/details/d62b0642a3495590ac38fd13a03f6742/?utm_source=claude_desktop",
                    "authors": "Kukjin Lee et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What is pinning the dead rows?": [
        {
            "area": "databases",
            "claimId": "databases-23",
            "claim": "One long-running transaction stops multi-version garbage collection from reclaiming old versions, and the latest MySQL and PostgreSQL are still vulnerable to it",
            "grade": "moderate",
            "boundary": "In-memory protocols under CCBench at 224 threads [25]; MySQL 8.0 and PostgreSQL 12 on disk [26]; out-of-memory snapshot isolation where one long query collapses throughput [91]",
            "role": "key",
            "sources": [
                {
                    "n": 25,
                    "title": "An analysis of concurrency control protocols for in-memory databases with CCBench",
                    "url": "https://consensus.app/papers/details/529f9554c59154059493a9136e044ba8/?utm_source=claude_desktop",
                    "authors": "Takayuki Tanabe et al.",
                    "year": 2020
                },
                {
                    "n": 26,
                    "title": "Long-lived Transactions Made Less Harmful",
                    "url": "https://consensus.app/papers/details/1f5943e4ae9654078be90595d285799c/?utm_source=claude_desktop",
                    "authors": "Jong-Bin Kim et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What is the defence that actually holds?": [
        {
            "area": "databases",
            "claimId": "databases-91",
            "claim": "Prepared statements stop SQL injection by binding input as data, and developers still build queries by string concatenation often enough that runtime rewriting tools exist to convert them",
            "grade": "moderate",
            "boundary": "Five commercial JSP applications under a benchmark of attacks [92]; one e-commerce login flow [93]. Both are demonstrations, not prevalence surveys",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "SQLPIL: SQL injection prevention by input labeling",
                    "url": "https://consensus.app/papers/details/79c62ca0befc58569092a36b712ae126/?utm_source=claude_desktop",
                    "authors": "Wes Masri et al.",
                    "year": 2015
                },
                {
                    "n": 93,
                    "title": "Securing web applications against SQL injection attacks - A Parameterised Query perspective)",
                    "url": "https://consensus.app/papers/details/3edf831fafb25b60b594e0230711f5ec/?utm_source=claude_desktop",
                    "authors": "J. Okesola et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-92",
            "claim": "SQL injection is a solved problem, because every framework uses prepared statements",
            "grade": "folklore",
            "boundary": "Two decades after its first description it stays in the OWASP top ten and reports put most websites at risk [94], and [92] built a runtime rewriter because the prepared-statement practice is not as pervasive as advised",
            "role": "distractor",
            "sources": []
        }
    ],
    "What is the defence the literature agrees on?": [
        {
            "area": "databases",
            "claimId": "databases-91",
            "claim": "Prepared statements stop SQL injection by binding input as data, and developers still build queries by string concatenation often enough that runtime rewriting tools exist to convert them",
            "grade": "moderate",
            "boundary": "Five commercial JSP applications under a benchmark of attacks [92]; one e-commerce login flow [93]. Both are demonstrations, not prevalence surveys",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "SQLPIL: SQL injection prevention by input labeling",
                    "url": "https://consensus.app/papers/details/79c62ca0befc58569092a36b712ae126/?utm_source=claude_desktop",
                    "authors": "Wes Masri et al.",
                    "year": 2015
                },
                {
                    "n": 93,
                    "title": "Securing web applications against SQL injection attacks - A Parameterised Query perspective)",
                    "url": "https://consensus.app/papers/details/3edf831fafb25b60b594e0230711f5ec/?utm_source=claude_desktop",
                    "authors": "J. Okesola et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-92",
            "claim": "SQL injection is a solved problem, because every framework uses prepared statements",
            "grade": "folklore",
            "boundary": "Two decades after its first description it stays in the OWASP top ten and reports put most websites at risk [94], and [92] built a runtime rewriter because the prepared-statement practice is not as pervasive as advised",
            "role": "distractor",
            "sources": []
        }
    ],
    "What is the most likely omission?": [
        {
            "area": "databases",
            "claimId": "databases-105",
            "claim": "Omitting a join clause returns an answer that is wrong without any error, and four cognitive causes were confirmed experimentally: working-memory load from intervening clauses, no cue in the problem statement, reuse of the single-table procedure, and never learning the procedure",
            "grade": "moderate",
            "boundary": "A 1995 experiment with a GOMS model of query writing [112]; still the clearest account of why the error recurs",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "User errors in database query composition",
                    "url": "https://consensus.app/papers/details/62fafde4b2225d359e4bc5d75c752035/?utm_source=claude_desktop",
                    "authors": "J. Smelcer",
                    "year": 1995
                }
            ]
        }
    ],
    "What is the problem with that?": [
        {
            "area": "databases",
            "claimId": "databases-47",
            "claim": "Classical normalisation theory assumes no duplicates and no nulls, so it does not fit real SQL data, and some SQL schemas cannot be brought into Boyce-Codd normal form",
            "grade": "moderate",
            "boundary": "A theoretical result about SQL semantics with duplicates and nulls, with experiments on real datasets",
            "role": "key",
            "sources": [
                {
                    "n": 51,
                    "title": "SQL Schema Design: Foundations, Normal Forms, and Normalization",
                    "url": "https://consensus.app/papers/details/89d8ae4aa2075a11a53eb45b87d92926/?utm_source=claude_desktop",
                    "authors": "Henning Köhler et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What is the proven ceiling on plan cost?": [
        {
            "area": "databases",
            "claimId": "databases-05",
            "claim": "If estimation error is bounded by a factor q, the chosen plan costs at most q to the fourth power more than the optimal plan",
            "grade": "moderate",
            "boundary": "A proven bound on plan cost, not a measurement of typical plans; the q-error must be bounded for it to apply",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Preventing Bad Plans by Bounding the Impact of Cardinality Estimation Errors",
                    "url": "https://consensus.app/papers/details/722b4f8d62515580bfe96188e8e4b2a9/?utm_source=claude_desktop",
                    "authors": "G. Moerkotte et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What is the proven worst case?": [
        {
            "area": "databases",
            "claimId": "databases-05",
            "claim": "If estimation error is bounded by a factor q, the chosen plan costs at most q to the fourth power more than the optimal plan",
            "grade": "moderate",
            "boundary": "A proven bound on plan cost, not a measurement of typical plans; the q-error must be bounded for it to apply",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Preventing Bad Plans by Bounding the Impact of Cardinality Estimation Errors",
                    "url": "https://consensus.app/papers/details/722b4f8d62515580bfe96188e8e4b2a9/?utm_source=claude_desktop",
                    "authors": "G. Moerkotte et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What is usually the dominant cause?": [
        {
            "area": "databases",
            "claimId": "databases-01",
            "claim": "Cardinality estimation errors are the dominant cause of poor query plans; the cost model and the plan enumeration strategy matter far less",
            "grade": "strong",
            "boundary": "The Join Order Benchmark on real IMDb data with correlated predicates, across PostgreSQL and commercial engines [1][2]; [79] adds four engines and a million executions. Main-memory first, with disk I/O modelling mattering more on disk [2]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                },
                {
                    "n": 3,
                    "title": "Still Asking: How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/33053ce54ee1538aa9398e56ceac3227/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2025
                },
                {
                    "n": 79,
                    "title": "Identifying the Root Causes of DBMS Suboptimality",
                    "url": "https://consensus.app/papers/details/d81d280aa8e05d9099a774fb815fc973/?utm_source=claude_desktop",
                    "authors": "Sabah Currim et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-75",
            "claim": "The optimiser picks a bad plan because its cost model is wrong",
            "grade": "folklore",
            "boundary": "The intuition behind tuning cost parameters. [1], [2] and [3] disentangle the components and find cardinality estimation dominant and the cost model comparatively unimportant",
            "role": "distractor",
            "sources": []
        }
    ],
    "What keeps latency flat at deep pages?": [
        {
            "area": "databases",
            "claimId": "databases-103",
            "claim": "Offset pagination degrades as the page number grows and becomes unstable under concurrent modification, while cursor pagination over an index keeps latency independent of the page position",
            "grade": "moderate",
            "boundary": "One zero-citation experiment on PostgreSQL and MongoDB through an NPM package [107]. The direction is the well-known one; the study is the only measurement returned",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "A Generalized Method for Cursor-Based Pagination in Heterogeneous Database Systems",
                    "url": "https://consensus.app/papers/details/77b89f8ea85c5667beaa7c20409fd3eb/?utm_source=claude_desktop",
                    "authors": "A. Stepanenko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "What kept queries running across such changes?": [
        {
            "area": "databases",
            "claimId": "databases-125",
            "claim": "Queries written without a FROM clause and resolved against the current schema at runtime cut the code modifications a structural schema change requires, with a success rate above 95 percent in supervised configurations",
            "grade": "moderate",
            "boundary": "One popular open-source project with many structural schema changes, one research prototype [141]",
            "role": "key",
            "sources": [
                {
                    "n": 141,
                    "title": "LESSQL: Dealing with Database Schema Changes in Continuous Deployment",
                    "url": "https://consensus.app/papers/details/bcc84f9ed6f552f19f5532365a43b583/?utm_source=claude_desktop",
                    "authors": "Ariel Afonso et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "What kind of predicate defeats the estimator?": [
        {
            "area": "databases",
            "claimId": "databases-02",
            "claim": "Every industrial cardinality estimator routinely produces large errors on join-crossing correlated predicates; table sampling solves the single-table case only",
            "grade": "moderate",
            "boundary": "Industrial estimators as of 2015 to 2017, on join-crossing correlated predicates. Sampling fixes single-table selectivity only [2]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What lag did the F1 protocol allow?": [
        {
            "area": "databases",
            "claimId": "databases-60",
            "claim": "Many common schema changes cause anomalies and corruption in a distributed store unless they are replaced by a sequence of changes in which every server is at most one schema version behind",
            "grade": "moderate",
            "boundary": "F1, a globally distributed store with stateless servers and no global membership. The one-version-behind rule is that system's protocol",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Online, Asynchronous Schema Change in F1",
                    "url": "https://consensus.app/papers/details/50f8df5fb7965381ae918bc805c59b90/?utm_source=claude_desktop",
                    "authors": "I. Rae et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What lets the change run without downtime?": [
        {
            "area": "databases",
            "claimId": "databases-59",
            "claim": "A schema change that needs a full table lock can be run with zero downtime by keeping both schema versions live and migrating the data underneath, at acceptable overhead, across 95 industrial evolution scenarios",
            "grade": "moderate",
            "boundary": "19 synthetic and 95 industrial evolution scenarios on the QuantumDB prototype, 2017 [65]; the shortcomings of earlier tools, avoidable downtime and no foreign key support, are in the workshop version [140]",
            "role": "key",
            "sources": [
                {
                    "n": 65,
                    "title": "Zero-Downtime SQL Database Schema Evolution for Continuous Deployment",
                    "url": "https://consensus.app/papers/details/7507d48ed2b456b3b9a213c3a925a3e3/?utm_source=claude_desktop",
                    "authors": "M. D. Jong et al.",
                    "year": 2017
                },
                {
                    "n": 140,
                    "title": "Continuous Deployment and Schema Evolution in SQL Databases",
                    "url": "https://consensus.app/papers/details/92b7c8bc3e3e5819a78f5444e6ab09fb/?utm_source=claude_desktop",
                    "authors": "M. D. Jong et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "What made test outcomes hardest to predict?": [
        {
            "area": "databases",
            "claimId": "databases-101",
            "claim": "SQL's treatment of NULL causes multiple distinct problems in everyday use according to a survey of database practitioners, and humans find the outcome of a test hard to predict when NULL meets a foreign key or a CHECK constraint",
            "grade": "moderate",
            "boundary": "A practitioner survey on null usage [103] and a human study of 96 generated schema tests [104]. The survey also finds foundational null research aimed at problems of limited practical relevance",
            "role": "key",
            "sources": [
                {
                    "n": 103,
                    "title": "Troubles with Nulls, Views from the Users",
                    "url": "https://consensus.app/papers/details/d079f85c996c5d41bbb17cdf5cc8f659/?utm_source=claude_desktop",
                    "authors": "Etienne Toussaint et al.",
                    "year": 2022
                },
                {
                    "n": 104,
                    "title": "What Factors Make SQL Test Cases Understandable for Testers? A Human Study of Automated Test Data Generation Techniques",
                    "url": "https://consensus.app/papers/details/aad88b43084d57359cc56ac0ecb20dd2/?utm_source=claude_desktop",
                    "authors": "Abdullah Alsharif et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What made the search hard in the tool study?": [
        {
            "area": "databases",
            "claimId": "databases-31",
            "claim": "Queries built at runtime through string concatenation or an ORM make adapting the program to a schema change harder, and the inconsistencies that result cause program failures",
            "grade": "moderate",
            "boundary": "Three real Java systems using JDBC, Hibernate and JPA",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Detecting and Preventing Program Inconsistencies under Database Schema Evolution",
                    "url": "https://consensus.app/papers/details/96c8e6fc024f580c9241b42c7123c94b/?utm_source=claude_desktop",
                    "authors": "L. Meurice et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What made throughput impact near-invisible in prototypes?": [
        {
            "area": "databases",
            "claimId": "databases-61",
            "claim": "Migrating data lazily on access lets a backwards-incompatible schema migration proceed with near-invisible impact on transaction throughput and latency",
            "grade": "moderate",
            "boundary": "BullFrog as a PostgreSQL extension under TPC-C with migrations [67]; Tesseract on a 40-core server [87]. Research prototypes",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "BullFrog: Online Schema Evolution via Lazy Evaluation",
                    "url": "https://consensus.app/papers/details/11d8d035edd65a3fabddcf76ec9fc284/?utm_source=claude_desktop",
                    "authors": "Souvik Bhattacherjee et al.",
                    "year": 2021
                },
                {
                    "n": 87,
                    "title": "Online Schema Evolution is (almost) Free for Snapshot Databases",
                    "url": "https://consensus.app/papers/details/35960972b32754d59da99762ae0f2a39/?utm_source=claude_desktop",
                    "authors": "Tianxun Hu et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "What makes a schema change hard here?": [
        {
            "area": "databases",
            "claimId": "databases-31",
            "claim": "Queries built at runtime through string concatenation or an ORM make adapting the program to a schema change harder, and the inconsistencies that result cause program failures",
            "grade": "moderate",
            "boundary": "Three real Java systems using JDBC, Hibernate and JPA",
            "role": "key",
            "sources": [
                {
                    "n": 35,
                    "title": "Detecting and Preventing Program Inconsistencies under Database Schema Evolution",
                    "url": "https://consensus.app/papers/details/96c8e6fc024f580c9241b42c7123c94b/?utm_source=claude_desktop",
                    "authors": "L. Meurice et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What median speedup did that produce?": [
        {
            "area": "databases",
            "claimId": "databases-10",
            "claim": "Nine ORM performance anti-patterns account for more than 200 performance issues across twelve real applications, and fixing 64 of them gave a median 2x speedup with fewer than five lines changed in most cases",
            "grade": "moderate",
            "boundary": "Twelve open-source Ruby on Rails applications and their bug trackers. Speedups measured on the authors' fixes of 64 issues",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "How not to Structure Your Database-Backed Web Applications: A Study of Performance Bugs in the Wild",
                    "url": "https://consensus.app/papers/details/60c8bb92c8b459bba18234b0785d0c51/?utm_source=claude_desktop",
                    "authors": "Junwen Yang et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "What must an index tuner estimate here?": [
        {
            "area": "databases",
            "claimId": "databases-57",
            "claim": "An index costs 5 to 15 percent additional storage and imposes maintenance work on every change to the indexed table, which is why index tuning has to estimate maintenance cost for write-heavy workloads",
            "grade": "moderate",
            "boundary": "[63] states the storage overhead as background from prior work; [62] measures maintenance cost on openGauss for high-write ratios",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "AutoIndex: An Incremental Index Management System for Dynamic Workloads",
                    "url": "https://consensus.app/papers/details/3268b1b686de55abb6012cb1944e3ab7/?utm_source=claude_desktop",
                    "authors": "Xuanhe Zhou et al.",
                    "year": 2022
                },
                {
                    "n": 63,
                    "title": "Two Birds, One Stone: A Fast, yet Lightweight, Indexing Scheme for Modern Database Systems",
                    "url": "https://consensus.app/papers/details/b59b074239b158258a8cc5dbdcd6ea59/?utm_source=claude_desktop",
                    "authors": "Jia Yu et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What must it estimate that read-only advisors skip?": [
        {
            "area": "databases",
            "claimId": "databases-57",
            "claim": "An index costs 5 to 15 percent additional storage and imposes maintenance work on every change to the indexed table, which is why index tuning has to estimate maintenance cost for write-heavy workloads",
            "grade": "moderate",
            "boundary": "[63] states the storage overhead as background from prior work; [62] measures maintenance cost on openGauss for high-write ratios",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "AutoIndex: An Incremental Index Management System for Dynamic Workloads",
                    "url": "https://consensus.app/papers/details/3268b1b686de55abb6012cb1944e3ab7/?utm_source=claude_desktop",
                    "authors": "Xuanhe Zhou et al.",
                    "year": 2022
                },
                {
                    "n": 63,
                    "title": "Two Birds, One Stone: A Fast, yet Lightweight, Indexing Scheme for Modern Database Systems",
                    "url": "https://consensus.app/papers/details/b59b074239b158258a8cc5dbdcd6ea59/?utm_source=claude_desktop",
                    "authors": "Jia Yu et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What must the policy weigh against read benefit?": [
        {
            "area": "databases",
            "claimId": "databases-57",
            "claim": "An index costs 5 to 15 percent additional storage and imposes maintenance work on every change to the indexed table, which is why index tuning has to estimate maintenance cost for write-heavy workloads",
            "grade": "moderate",
            "boundary": "[63] states the storage overhead as background from prior work; [62] measures maintenance cost on openGauss for high-write ratios",
            "role": "key",
            "sources": [
                {
                    "n": 62,
                    "title": "AutoIndex: An Incremental Index Management System for Dynamic Workloads",
                    "url": "https://consensus.app/papers/details/3268b1b686de55abb6012cb1944e3ab7/?utm_source=claude_desktop",
                    "authors": "Xuanhe Zhou et al.",
                    "year": 2022
                },
                {
                    "n": 63,
                    "title": "Two Birds, One Stone: A Fast, yet Lightweight, Indexing Scheme for Modern Database Systems",
                    "url": "https://consensus.app/papers/details/b59b074239b158258a8cc5dbdcd6ea59/?utm_source=claude_desktop",
                    "authors": "Jia Yu et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What often became the performance bottleneck?": [
        {
            "area": "databases",
            "claimId": "databases-129",
            "claim": "In hybrid transactional and analytical workloads the reclamation of old row versions often becomes the bottleneck: under long-running queries the version count grows and slows the whole system, and background cleaning leaves the engine vulnerable to spikes",
            "grade": "moderate",
            "boundary": "An in-memory MVCC engine under HTAP and TPC-C [136]; the same mechanism on disk is [26] and [91]",
            "role": "key",
            "sources": [
                {
                    "n": 136,
                    "title": "Scalable Garbage Collection for In-Memory MVCC Systems",
                    "url": "https://consensus.app/papers/details/007c263c600e5adc94b3ce0092c4c829/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "What plan-cost bound does that give?": [
        {
            "area": "databases",
            "claimId": "databases-05",
            "claim": "If estimation error is bounded by a factor q, the chosen plan costs at most q to the fourth power more than the optimal plan",
            "grade": "moderate",
            "boundary": "A proven bound on plan cost, not a measurement of typical plans; the q-error must be bounded for it to apply",
            "role": "key",
            "sources": [
                {
                    "n": 8,
                    "title": "Preventing Bad Plans by Bounding the Impact of Cardinality Estimation Errors",
                    "url": "https://consensus.app/papers/details/722b4f8d62515580bfe96188e8e4b2a9/?utm_source=claude_desktop",
                    "authors": "G. Moerkotte et al.",
                    "year": 2009
                }
            ]
        }
    ],
    "What potential did automatic indexing find in customer workloads?": [
        {
            "area": "databases",
            "claimId": "databases-55",
            "claim": "Continuous automatic index management on customer workloads found a 15 percent performance gain and a 60 percent space reclamation potential from dropping unused indexes",
            "grade": "moderate",
            "boundary": "Oracle 19c and Autonomous Database, on customer and public workloads. The 60 percent is potential, not realised",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Automatic Indexing in Oracle",
                    "url": "https://consensus.app/papers/details/4dd1e9ed80cd537fb354eeff2440a2e4/?utm_source=claude_desktop",
                    "authors": "Sunil Chakkappen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What prevents corruption during the change?": [
        {
            "area": "databases",
            "claimId": "databases-60",
            "claim": "Many common schema changes cause anomalies and corruption in a distributed store unless they are replaced by a sequence of changes in which every server is at most one schema version behind",
            "grade": "moderate",
            "boundary": "F1, a globally distributed store with stateless servers and no global membership. The one-version-behind rule is that system's protocol",
            "role": "key",
            "sources": [
                {
                    "n": 66,
                    "title": "Online, Asynchronous Schema Change in F1",
                    "url": "https://consensus.app/papers/details/50f8df5fb7965381ae918bc805c59b90/?utm_source=claude_desktop",
                    "authors": "I. Rae et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What raised throughput several times in benchmarks?": [
        {
            "area": "databases",
            "claimId": "databases-111",
            "claim": "Issuing the contentious queries of a transaction as late as possible, by reordering the application code, raised transaction throughput by up to 6.53 times and cut latency by up to 85 percent",
            "grade": "moderate",
            "boundary": "A query-aware compiler on transaction benchmarks under lock-based concurrency control [118]. The gain depends on how much of the transaction is contentious",
            "role": "key",
            "sources": [
                {
                    "n": 118,
                    "title": "Leveraging Lock Contention to Improve OLTP Application Performance",
                    "url": "https://consensus.app/papers/details/1d858798bd1953848736d0036eb3968b/?utm_source=claude_desktop",
                    "authors": "Cong Yan et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "What ratio did 221,171 schemas show?": [
        {
            "area": "databases",
            "claimId": "databases-50",
            "claim": "Across 221,171 real schemas on GitHub, 1.7 million tables carry about 700 thousand foreign key relationships, so most tables declare none",
            "grade": "moderate",
            "boundary": "221,171 schemas from SQL files on GitHub. A count of declared relationships, not of intended ones",
            "role": "key",
            "sources": [
                {
                    "n": 54,
                    "title": "SchemaPile: A Large Collection of Relational Database Schemas",
                    "url": "https://consensus.app/papers/details/ca686c77641f55629fee63d7eeb8f7bf/?utm_source=claude_desktop",
                    "authors": "Till Döhmen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "What ratio did 4,222 open-source applications show?": [
        {
            "area": "databases",
            "claimId": "databases-116",
            "claim": "Across 4,222 open-source PHP applications that use SQL, 2,789 transactions were found and only 418 signs of an isolation adjustment, so most transactions run at engine defaults that expose them to anomalies",
            "grade": "moderate",
            "boundary": "A preliminary study reported as a poster, one citation [124]. The count is an indicator search over source code, not a runtime measurement",
            "role": "key",
            "sources": [
                {
                    "n": 124,
                    "title": "Poster: The Risk of Insufficient Isolation of Database Transactions in Web Applications",
                    "url": "https://consensus.app/papers/details/ac7c990ef21d5b7095d8165d44a566ea/?utm_source=claude_desktop",
                    "authors": "Simon Koch et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "What reporting level cut errors in the experiment?": [
        {
            "area": "databases",
            "claimId": "databases-122",
            "claim": "Identifying the impact of a schema change at the level of fields and methods rather than classes cut the time to make the change and the number of errors",
            "grade": "moderate",
            "boundary": "A controlled student experiment plus the authors' judgement on one real application, 2001, four citations [130]. The direction, not the size",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Identifying Impacts of Database Schema Changes on Applications",
                    "url": "https://consensus.app/papers/details/ec198c974e69527884e88db0c7f4da50/?utm_source=claude_desktop",
                    "authors": "Amela Karahasanovic",
                    "year": 2001
                }
            ]
        }
    ],
    "What share of tables never changed at all?": [
        {
            "area": "databases",
            "claimId": "databases-27",
            "claim": "Schemas evolve frequently through an application's life, schema changes induce significant code changes, and 80 percent of the changes fall on 20 to 30 percent of the tables while about 40 percent of tables never change",
            "grade": "moderate",
            "boundary": "Ten large open-source database applications, 160K revisions, 2013",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "An empirical analysis of the co-evolution of schema and code in database applications",
                    "url": "https://consensus.app/papers/details/41e28df521265f198216524b399afc00/?utm_source=claude_desktop",
                    "authors": "Dong Qiu et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "What space did automatic indexing find reclaimable?": [
        {
            "area": "databases",
            "claimId": "databases-55",
            "claim": "Continuous automatic index management on customer workloads found a 15 percent performance gain and a 60 percent space reclamation potential from dropping unused indexes",
            "grade": "moderate",
            "boundary": "Oracle 19c and Autonomous Database, on customer and public workloads. The 60 percent is potential, not realised",
            "role": "key",
            "sources": [
                {
                    "n": 60,
                    "title": "Automatic Indexing in Oracle",
                    "url": "https://consensus.app/papers/details/4dd1e9ed80cd537fb354eeff2440a2e4/?utm_source=claude_desktop",
                    "authors": "Sunil Chakkappen et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "What stays unsolved in industrial systems?": [
        {
            "area": "databases",
            "claimId": "databases-02",
            "claim": "Every industrial cardinality estimator routinely produces large errors on join-crossing correlated predicates; table sampling solves the single-table case only",
            "grade": "moderate",
            "boundary": "Industrial estimators as of 2015 to 2017, on join-crossing correlated predicates. Sampling fixes single-table selectivity only [2]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "What stops the injection here?": [
        {
            "area": "databases",
            "claimId": "databases-91",
            "claim": "Prepared statements stop SQL injection by binding input as data, and developers still build queries by string concatenation often enough that runtime rewriting tools exist to convert them",
            "grade": "moderate",
            "boundary": "Five commercial JSP applications under a benchmark of attacks [92]; one e-commerce login flow [93]. Both are demonstrations, not prevalence surveys",
            "role": "key",
            "sources": [
                {
                    "n": 92,
                    "title": "SQLPIL: SQL injection prevention by input labeling",
                    "url": "https://consensus.app/papers/details/79c62ca0befc58569092a36b712ae126/?utm_source=claude_desktop",
                    "authors": "Wes Masri et al.",
                    "year": 2015
                },
                {
                    "n": 93,
                    "title": "Securing web applications against SQL injection attacks - A Parameterised Query perspective)",
                    "url": "https://consensus.app/papers/details/3edf831fafb25b60b594e0230711f5ec/?utm_source=claude_desktop",
                    "authors": "J. Okesola et al.",
                    "year": 2023
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-92",
            "claim": "SQL injection is a solved problem, because every framework uses prepared statements",
            "grade": "folklore",
            "boundary": "Two decades after its first description it stays in the OWASP top ten and reports put most websites at risk [94], and [92] built a runtime rewriter because the prepared-statement practice is not as pervasive as advised",
            "role": "distractor",
            "sources": []
        }
    ],
    "What trade did the measurements attach to that standard?": [
        {
            "area": "databases",
            "claimId": "databases-97",
            "claim": "Auto-increment keys insert faster and store smaller than UUID keys, the speed gap is small on PostgreSQL, and a random-ordered key wins only when the working set exceeds memory and the pages touched can be bounded",
            "grade": "moderate",
            "boundary": "Two zero-citation studies: a CSV bulk-load comparison on PostgreSQL and MongoDB [98] and a B+-tree write analysis of GUID against IDENTITY ordering [99]. The direction transfers; the numbers do not",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Pengujian Perfoma UUID Sebagai Primary Key Pada Database PostgreSQL Dan MongoDB",
                    "url": "https://consensus.app/papers/details/0d4f52d8dee1512782ade784d196b7f0/?utm_source=claude_desktop",
                    "authors": "Muhamad Kamal Shamlan et al.",
                    "year": 2025
                },
                {
                    "n": 99,
                    "title": "Performance analysis of write operations in identity and UUID ordered tables",
                    "url": "https://consensus.app/papers/details/70b12c92594255d0ac7d5d0708f788af/?utm_source=claude_desktop",
                    "authors": "Maciej Penar",
                    "year": 2020
                }
            ]
        }
    ],
    "What varies between file systems?": [
        {
            "area": "databases",
            "claimId": "databases-37",
            "claim": "The correctness of an application's crash-consistency protocol depends on persistence properties that vary widely across six Linux file systems, and eleven widely used systems carried 60 crash vulnerabilities between them",
            "grade": "moderate",
            "boundary": "Six Linux file systems and eleven applications in 2014. About application update protocols, not engine internals alone",
            "role": "key",
            "sources": [
                {
                    "n": 41,
                    "title": "All File Systems Are Not Created Equal: On the Complexity of Crafting Crash-Consistent Applications",
                    "url": "https://consensus.app/papers/details/cc865cc4398b5298b4a7eb0bdf411c6b/?utm_source=claude_desktop",
                    "authors": "Thanumalayan Sankaranarayana Pillai et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "When are such constraints usually added?": [
        {
            "area": "databases",
            "claimId": "databases-100",
            "claim": "Web applications miss integrity constraints and add them as afterthoughts after production incidents such as a crashed order page or corrupted inventory; a tool inferring constraints from application code found 210 missing across eight deployed applications, with 75 of 92 reported ones confirmed",
            "grade": "strong",
            "boundary": "Eight widely deployed open-source e-commerce and communication applications plus one commercial company with millions of users [102]; the same absence measured independently in [101], [31] and [46]",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Protecting Data Integrity of Web Applications with Database Constraints Inferred from Application Code",
                    "url": "https://consensus.app/papers/details/b35b612e48475530af02a63f5f97d4fb/?utm_source=claude_desktop",
                    "authors": "Haochen Huang et al.",
                    "year": 2023
                },
                {
                    "n": 101,
                    "title": "The Usage of Declarative Integrity Constraints in the SQL Databases of Some Existing Software",
                    "url": "https://consensus.app/papers/details/aca5a72237005baba225e790eab083ab/?utm_source=claude_desktop",
                    "authors": "Erki Eessaar",
                    "year": 2021
                }
            ]
        }
    ],
    "When did a non-cheapest plan measure faster?": [
        {
            "area": "databases",
            "claimId": "databases-09",
            "claim": "Choosing the plan that is robust to estimation error, rather than the plan with the lowest estimated cost, gives up to a 3.49x speedup on real and synthetic benchmarks",
            "grade": "moderate",
            "boundary": "Real-world and synthetic benchmarks on one research prototype; the 3.49x is a maximum, not a typical gain",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Robustness Metrics for Relational Query Execution Plans",
                    "url": "https://consensus.app/papers/details/66f4e714b96d5f47a717fbecdbe77747/?utm_source=claude_desktop",
                    "authors": "Florian Wolf et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "When did a random key measurably win?": [
        {
            "area": "databases",
            "claimId": "databases-97",
            "claim": "Auto-increment keys insert faster and store smaller than UUID keys, the speed gap is small on PostgreSQL, and a random-ordered key wins only when the working set exceeds memory and the pages touched can be bounded",
            "grade": "moderate",
            "boundary": "Two zero-citation studies: a CSV bulk-load comparison on PostgreSQL and MongoDB [98] and a B+-tree write analysis of GUID against IDENTITY ordering [99]. The direction transfers; the numbers do not",
            "role": "key",
            "sources": [
                {
                    "n": 98,
                    "title": "Pengujian Perfoma UUID Sebagai Primary Key Pada Database PostgreSQL Dan MongoDB",
                    "url": "https://consensus.app/papers/details/0d4f52d8dee1512782ade784d196b7f0/?utm_source=claude_desktop",
                    "authors": "Muhamad Kamal Shamlan et al.",
                    "year": 2025
                },
                {
                    "n": 99,
                    "title": "Performance analysis of write operations in identity and UUID ordered tables",
                    "url": "https://consensus.app/papers/details/70b12c92594255d0ac7d5d0708f788af/?utm_source=claude_desktop",
                    "authors": "Maciej Penar",
                    "year": 2020
                }
            ]
        }
    ],
    "When do such missing constraints usually get added?": [
        {
            "area": "databases",
            "claimId": "databases-100",
            "claim": "Web applications miss integrity constraints and add them as afterthoughts after production incidents such as a crashed order page or corrupted inventory; a tool inferring constraints from application code found 210 missing across eight deployed applications, with 75 of 92 reported ones confirmed",
            "grade": "strong",
            "boundary": "Eight widely deployed open-source e-commerce and communication applications plus one commercial company with millions of users [102]; the same absence measured independently in [101], [31] and [46]",
            "role": "key",
            "sources": [
                {
                    "n": 102,
                    "title": "Protecting Data Integrity of Web Applications with Database Constraints Inferred from Application Code",
                    "url": "https://consensus.app/papers/details/b35b612e48475530af02a63f5f97d4fb/?utm_source=claude_desktop",
                    "authors": "Haochen Huang et al.",
                    "year": 2023
                },
                {
                    "n": 101,
                    "title": "The Usage of Declarative Integrity Constraints in the SQL Databases of Some Existing Software",
                    "url": "https://consensus.app/papers/details/aca5a72237005baba225e790eab083ab/?utm_source=claude_desktop",
                    "authors": "Erki Eessaar",
                    "year": 2021
                }
            ]
        }
    ],
    "When is each row physically migrated under lazy evaluation?": [
        {
            "area": "databases",
            "claimId": "databases-61",
            "claim": "Migrating data lazily on access lets a backwards-incompatible schema migration proceed with near-invisible impact on transaction throughput and latency",
            "grade": "moderate",
            "boundary": "BullFrog as a PostgreSQL extension under TPC-C with migrations [67]; Tesseract on a 40-core server [87]. Research prototypes",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "BullFrog: Online Schema Evolution via Lazy Evaluation",
                    "url": "https://consensus.app/papers/details/11d8d035edd65a3fabddcf76ec9fc284/?utm_source=claude_desktop",
                    "authors": "Souvik Bhattacherjee et al.",
                    "year": 2021
                },
                {
                    "n": 87,
                    "title": "Online Schema Evolution is (almost) Free for Snapshot Databases",
                    "url": "https://consensus.app/papers/details/35960972b32754d59da99762ae0f2a39/?utm_source=claude_desktop",
                    "authors": "Tianxun Hu et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Where can that bug live?": [
        {
            "area": "databases",
            "claimId": "databases-25",
            "claim": "Faulty transaction processing in production engines produces incorrect database states: 140 bugs across six engines, and a serial-schedule oracle found 22 new violations in their latest versions",
            "grade": "moderate",
            "boundary": "MySQL, PostgreSQL, SQLite, MariaDB, CockroachDB and TiDB [28]; the same six under generated schedules [29]. About engine bugs, not about isolation levels",
            "role": "key",
            "sources": [
                {
                    "n": 28,
                    "title": "Understanding Transaction Bugs in Database Systems",
                    "url": "https://consensus.app/papers/details/ab4e6f15819a5eacb90575009b51c1c9/?utm_source=claude_desktop",
                    "authors": "Ziyu Cui et al.",
                    "year": 2024
                },
                {
                    "n": 29,
                    "title": "Simple Testing Can Expose Most Critical Transaction Bugs: Understanding and Detecting Write-Specific Serializability Violations in Database Systems",
                    "url": "https://consensus.app/papers/details/63f8c2b6b0ea54a599b7ac011e4093c0/?utm_source=claude_desktop",
                    "authors": "Ziyu Cui et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Where did 27 Rails applications lose most time?": [
        {
            "area": "databases",
            "claimId": "databases-12",
            "claim": "Fixing database-access inefficiencies in ORM applications reduces query time by up to 91 percent and page response time by up to 98 percent",
            "grade": "strong",
            "boundary": "27 Rails applications [12], two open-source and one industrial system on Hibernate [15], twelve Rails applications [11]. The percentages are best cases on fixed issues",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "How not to Structure Your Database-Backed Web Applications: A Study of Performance Bugs in the Wild",
                    "url": "https://consensus.app/papers/details/60c8bb92c8b459bba18234b0785d0c51/?utm_source=claude_desktop",
                    "authors": "Junwen Yang et al.",
                    "year": 2018
                },
                {
                    "n": 12,
                    "title": "Understanding Database Performance Inefficiencies in Real-world Web Applications",
                    "url": "https://consensus.app/papers/details/e7902119412f5e1694c97f43805f8f32/?utm_source=claude_desktop",
                    "authors": "Cong Yan et al.",
                    "year": 2017
                },
                {
                    "n": 15,
                    "title": "Detecting performance anti-patterns for applications developed using object-relational mapping",
                    "url": "https://consensus.app/papers/details/134f6bdef7d15e2f9940c470a84e8319/?utm_source=claude_desktop",
                    "authors": "T. Chen et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Where did a study of 103 bugs find the faults?": [
        {
            "area": "databases",
            "claimId": "databases-41",
            "claim": "Crash recovery mechanisms such as write-ahead logging are themselves a source of bugs: 103 crash-recovery bugs across four distributed stores",
            "grade": "moderate",
            "boundary": "ZooKeeper, Hadoop MapReduce, Cassandra and HBase: distributed stores. A single-node engine is a different setting, and the claim is kept for the mechanism and not the count",
            "role": "key",
            "sources": [
                {
                    "n": 45,
                    "title": "An empirical study on crash recovery bugs in large-scale distributed systems",
                    "url": "https://consensus.app/papers/details/ea8fd288c1e7519d931cfaee59b4a272/?utm_source=claude_desktop",
                    "authors": "Yu Gao et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Where did fixing inefficiencies recover the most?": [
        {
            "area": "databases",
            "claimId": "databases-12",
            "claim": "Fixing database-access inefficiencies in ORM applications reduces query time by up to 91 percent and page response time by up to 98 percent",
            "grade": "strong",
            "boundary": "27 Rails applications [12], two open-source and one industrial system on Hibernate [15], twelve Rails applications [11]. The percentages are best cases on fixed issues",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "How not to Structure Your Database-Backed Web Applications: A Study of Performance Bugs in the Wild",
                    "url": "https://consensus.app/papers/details/60c8bb92c8b459bba18234b0785d0c51/?utm_source=claude_desktop",
                    "authors": "Junwen Yang et al.",
                    "year": 2018
                },
                {
                    "n": 12,
                    "title": "Understanding Database Performance Inefficiencies in Real-world Web Applications",
                    "url": "https://consensus.app/papers/details/e7902119412f5e1694c97f43805f8f32/?utm_source=claude_desktop",
                    "authors": "Cong Yan et al.",
                    "year": 2017
                },
                {
                    "n": 15,
                    "title": "Detecting performance anti-patterns for applications developed using object-relational mapping",
                    "url": "https://consensus.app/papers/details/134f6bdef7d15e2f9940c470a84e8319/?utm_source=claude_desktop",
                    "authors": "T. Chen et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Where did most later changes land?": [
        {
            "area": "databases",
            "claimId": "databases-27",
            "claim": "Schemas evolve frequently through an application's life, schema changes induce significant code changes, and 80 percent of the changes fall on 20 to 30 percent of the tables while about 40 percent of tables never change",
            "grade": "moderate",
            "boundary": "Ten large open-source database applications, 160K revisions, 2013",
            "role": "key",
            "sources": [
                {
                    "n": 31,
                    "title": "An empirical analysis of the co-evolution of schema and code in database applications",
                    "url": "https://consensus.app/papers/details/41e28df521265f198216524b399afc00/?utm_source=claude_desktop",
                    "authors": "Dong Qiu et al.",
                    "year": 2013
                }
            ]
        }
    ],
    "Where did semantic omissions cluster in 160,000 snapshots?": [
        {
            "area": "databases",
            "claimId": "databases-106",
            "claim": "The majority of semantic mistakes in SQL are omissions, and most of them occur in queries that need a JOIN, a subquery or a GROUP BY",
            "grade": "moderate",
            "boundary": "160,000 query snapshots from 2,300 students over nine years [111]",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Students' Semantic Mistakes in Writing Seven Different Types of SQL Queries",
                    "url": "https://consensus.app/papers/details/a754f68096c95e8988f5b51a22e10aca/?utm_source=claude_desktop",
                    "authors": "A. Ahadi et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Where did single-version locking measure well?": [
        {
            "area": "databases",
            "claimId": "databases-21",
            "claim": "Single-version locking performs well when transactions are short and contention is low, and degrades under hotspots and long-running transactions where multi-version schemes do not",
            "grade": "moderate",
            "boundary": "Main-memory engines under a prototype, 2011. The single-version case is the one most disk-based engines no longer ship",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "High-Performance Concurrency Control Mechanisms for Main-Memory Databases",
                    "url": "https://consensus.app/papers/details/1f3d1ae8ae935a1981c55520b056318d/?utm_source=claude_desktop",
                    "authors": "P. Larson et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "Where did the estimate-free comparison say the payoff is smallest?": [
        {
            "area": "databases",
            "claimId": "databases-04",
            "claim": "Without indexes, cardinality estimates have marginal impact on plan quality; with indexes, a wrong estimate picks the wrong physical operator even when the join order is right",
            "grade": "moderate",
            "boundary": "One study on JOB, arXiv with three citations. Non-indexed against indexed settings, and highly parallel main-memory engines where estimates matter less. Treat as one measurement",
            "role": "key",
            "sources": [
                {
                    "n": 7,
                    "title": "Analyzing Query Optimizer Performance in the Presence and Absence of Cardinality Estimates",
                    "url": "https://consensus.app/papers/details/a5466fea328f53dfb1726810e76535b2/?utm_source=claude_desktop",
                    "authors": "Asoke Datta et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Where did the evidence put the money?": [
        {
            "area": "databases",
            "claimId": "databases-01",
            "claim": "Cardinality estimation errors are the dominant cause of poor query plans; the cost model and the plan enumeration strategy matter far less",
            "grade": "strong",
            "boundary": "The Join Order Benchmark on real IMDb data with correlated predicates, across PostgreSQL and commercial engines [1][2]; [79] adds four engines and a million executions. Main-memory first, with disk I/O modelling mattering more on disk [2]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                },
                {
                    "n": 3,
                    "title": "Still Asking: How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/33053ce54ee1538aa9398e56ceac3227/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2025
                },
                {
                    "n": 79,
                    "title": "Identifying the Root Causes of DBMS Suboptimality",
                    "url": "https://consensus.app/papers/details/d81d280aa8e05d9099a774fb815fc973/?utm_source=claude_desktop",
                    "authors": "Sabah Currim et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-75",
            "claim": "The optimiser picks a bad plan because its cost model is wrong",
            "grade": "folklore",
            "boundary": "The intuition behind tuning cost parameters. [1], [2] and [3] disentangle the components and find cardinality estimation dominant and the cost model comparatively unimportant",
            "role": "distractor",
            "sources": []
        }
    ],
    "Where did the measurable gain stop?": [
        {
            "area": "databases",
            "claimId": "databases-44",
            "claim": "Normalising a real dataset from 1NF to 2NF cut disk size by 10 percent, raised throughput fourfold and cut energy per transaction by 74 percent; further normalisation to 4NF gained little",
            "grade": "moderate",
            "boundary": "The IMDb dataset on PostgreSQL, one case, arXiv. The 1NF to 2NF step carries the whole gain",
            "role": "key",
            "sources": [
                {
                    "n": 48,
                    "title": "On the effects of logical database design on database size, query complexity, query performance, and energy consumption",
                    "url": "https://consensus.app/papers/details/38dcabb987115f01ba5793f02b023dc1/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus",
                    "year": 2025
                }
            ]
        }
    ],
    "Where do industrial estimators still fail?": [
        {
            "area": "databases",
            "claimId": "databases-02",
            "claim": "Every industrial cardinality estimator routinely produces large errors on join-crossing correlated predicates; table sampling solves the single-table case only",
            "grade": "moderate",
            "boundary": "Industrial estimators as of 2015 to 2017, on join-crossing correlated predicates. Sampling fixes single-table selectivity only [2]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Where do most omissions cluster?": [
        {
            "area": "databases",
            "claimId": "databases-106",
            "claim": "The majority of semantic mistakes in SQL are omissions, and most of them occur in queries that need a JOIN, a subquery or a GROUP BY",
            "grade": "moderate",
            "boundary": "160,000 query snapshots from 2,300 students over nine years [111]",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Students' Semantic Mistakes in Writing Seven Different Types of SQL Queries",
                    "url": "https://consensus.app/papers/details/a754f68096c95e8988f5b51a22e10aca/?utm_source=claude_desktop",
                    "authors": "A. Ahadi et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Where were durability bugs mostly triggered?": [
        {
            "area": "databases",
            "claimId": "databases-38",
            "claim": "Durability bugs in production engines manifest as data loss, inconsistency, log corruption and unavailability, and are triggered by faults during file-system or kernel calls; a targeted tester found 48 unknown ones, eight with CVEs",
            "grade": "moderate",
            "boundary": "Four widely used engines for the 43 studied bugs, eight for the 48 new; fault injection at file-system and kernel calls",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Fawkes: Finding Data Durability Bugs in DBMSs via Recovered Data State Verification",
                    "url": "https://consensus.app/papers/details/904e66f10b865e238a37d9b903a87ed7/?utm_source=claude_desktop",
                    "authors": "Zhiyong Wu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which algorithm dominated the others?": [
        {
            "area": "databases",
            "claimId": "databases-56",
            "claim": "Index selection algorithms differ widely in solution quality and runtime, and none dominates across the Join Order, TPC-H and TPC-DS benchmarks",
            "grade": "moderate",
            "boundary": "Eight algorithms on JOB, TPC-H and TPC-DS, analytical workloads",
            "role": "key",
            "sources": [
                {
                    "n": 61,
                    "title": "Magic mirror in my hand, which is the best in the land?",
                    "url": "https://consensus.app/papers/details/9b89e5945e67561fa4d43e9137eee049/?utm_source=claude_desktop",
                    "authors": "Jan Kossmann et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which anti-pattern is this?": [
        {
            "area": "databases",
            "claimId": "databases-11",
            "claim": "The N+1 query pattern is prevalent in ORM applications, and batching the N queries into one improves performance by up to 7.67x, with the gain growing as the database grows",
            "grade": "moderate",
            "boundary": "Eight JavaScript projects on the Sequelize ORM, 44 N+1 pairs. The 7.67x and 38.58x are maxima at growing database sizes",
            "role": "key",
            "sources": [
                {
                    "n": 14,
                    "title": "reformulator: Automated Refactoring of the N+1 Problem in Database-Backed Applications",
                    "url": "https://consensus.app/papers/details/05c05083c0555579b2312b490a8b5833/?utm_source=claude_desktop",
                    "authors": "Alexi Turcotte et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which approach ran single-step incompatible migrations without downtime?": [
        {
            "area": "databases",
            "claimId": "databases-61",
            "claim": "Migrating data lazily on access lets a backwards-incompatible schema migration proceed with near-invisible impact on transaction throughput and latency",
            "grade": "moderate",
            "boundary": "BullFrog as a PostgreSQL extension under TPC-C with migrations [67]; Tesseract on a 40-core server [87]. Research prototypes",
            "role": "key",
            "sources": [
                {
                    "n": 67,
                    "title": "BullFrog: Online Schema Evolution via Lazy Evaluation",
                    "url": "https://consensus.app/papers/details/11d8d035edd65a3fabddcf76ec9fc284/?utm_source=claude_desktop",
                    "authors": "Souvik Bhattacherjee et al.",
                    "year": 2021
                },
                {
                    "n": 87,
                    "title": "Online Schema Evolution is (almost) Free for Snapshot Databases",
                    "url": "https://consensus.app/papers/details/35960972b32754d59da99762ae0f2a39/?utm_source=claude_desktop",
                    "authors": "Tianxun Hu et al.",
                    "year": 2022
                }
            ]
        }
    ],
    "Which bug class rose with Hibernate?": [
        {
            "area": "databases",
            "claimId": "databases-16",
            "claim": "Across 423 database-access bugs in seven Java applications, SQL query, schema and API bugs cover 84 percent; SQL query bugs dominate with JDBC and API bugs dominate with Hibernate",
            "grade": "moderate",
            "boundary": "Seven large Java open-source applications on MySQL or PostgreSQL, 423 manually classified bugs",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "An Empirical Study on the Characteristics of Database Access Bugs in Java Applications",
                    "url": "https://consensus.app/papers/details/cdbb915bbbdc525f8fe71330b1d84fe6/?utm_source=claude_desktop",
                    "authors": "Wei Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which category dominated with plain JDBC?": [
        {
            "area": "databases",
            "claimId": "databases-16",
            "claim": "Across 423 database-access bugs in seven Java applications, SQL query, schema and API bugs cover 84 percent; SQL query bugs dominate with JDBC and API bugs dominate with Hibernate",
            "grade": "moderate",
            "boundary": "Seven large Java open-source applications on MySQL or PostgreSQL, 423 manually classified bugs",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "An Empirical Study on the Characteristics of Database Access Bugs in Java Applications",
                    "url": "https://consensus.app/papers/details/cdbb915bbbdc525f8fe71330b1d84fe6/?utm_source=claude_desktop",
                    "authors": "Wei Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which choice gave measured speedups?": [
        {
            "area": "databases",
            "claimId": "databases-09",
            "claim": "Choosing the plan that is robust to estimation error, rather than the plan with the lowest estimated cost, gives up to a 3.49x speedup on real and synthetic benchmarks",
            "grade": "moderate",
            "boundary": "Real-world and synthetic benchmarks on one research prototype; the 3.49x is a maximum, not a typical gain",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Robustness Metrics for Relational Query Execution Plans",
                    "url": "https://consensus.app/papers/details/66f4e714b96d5f47a717fbecdbe77747/?utm_source=claude_desktop",
                    "authors": "Florian Wolf et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which component became the first bottleneck?": [
        {
            "area": "databases",
            "claimId": "databases-119",
            "claim": "On multicore hardware the centralised lock manager is the first contended component in an engine, and bypassing it for hot locks or assigning work by data rather than by thread raised throughput up to 4.8 times",
            "grade": "moderate",
            "boundary": "Shore-MT prototypes on 2009 and 2010 multicore hardware [127][128]; engine internals, not application code",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Improving OLTP Scalability using Speculative Lock Inheritance",
                    "url": "https://consensus.app/papers/details/1bbb92e9b9985169b013162fb62f7e59/?utm_source=claude_desktop",
                    "authors": "Ryan Johnson et al.",
                    "year": 2009
                },
                {
                    "n": 128,
                    "title": "Data-oriented transaction execution",
                    "url": "https://consensus.app/papers/details/8a16bf8cc66d5c509fc7bea9b16cd119/?utm_source=claude_desktop",
                    "authors": "Ippokratis Pandis et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "Which component did the benchmark find mattered most?": [
        {
            "area": "databases",
            "claimId": "databases-01",
            "claim": "Cardinality estimation errors are the dominant cause of poor query plans; the cost model and the plan enumeration strategy matter far less",
            "grade": "strong",
            "boundary": "The Join Order Benchmark on real IMDb data with correlated predicates, across PostgreSQL and commercial engines [1][2]; [79] adds four engines and a million executions. Main-memory first, with disk I/O modelling mattering more on disk [2]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                },
                {
                    "n": 3,
                    "title": "Still Asking: How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/33053ce54ee1538aa9398e56ceac3227/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2025
                },
                {
                    "n": 79,
                    "title": "Identifying the Root Causes of DBMS Suboptimality",
                    "url": "https://consensus.app/papers/details/d81d280aa8e05d9099a774fb815fc973/?utm_source=claude_desktop",
                    "authors": "Sabah Currim et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-75",
            "claim": "The optimiser picks a bad plan because its cost model is wrong",
            "grade": "folklore",
            "boundary": "The intuition behind tuning cost parameters. [1], [2] and [3] disentangle the components and find cardinality estimation dominant and the cost model comparatively unimportant",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which component is most likely at fault?": [
        {
            "area": "databases",
            "claimId": "databases-01",
            "claim": "Cardinality estimation errors are the dominant cause of poor query plans; the cost model and the plan enumeration strategy matter far less",
            "grade": "strong",
            "boundary": "The Join Order Benchmark on real IMDb data with correlated predicates, across PostgreSQL and commercial engines [1][2]; [79] adds four engines and a million executions. Main-memory first, with disk I/O modelling mattering more on disk [2]",
            "role": "key",
            "sources": [
                {
                    "n": 1,
                    "title": "How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2015
                },
                {
                    "n": 2,
                    "title": "Query optimization through the looking glass, and what we found running the Join Order Benchmark",
                    "url": "https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2017
                },
                {
                    "n": 3,
                    "title": "Still Asking: How Good Are Query Optimizers, Really?",
                    "url": "https://consensus.app/papers/details/33053ce54ee1538aa9398e56ceac3227/?utm_source=claude_desktop",
                    "authors": "Viktor Leis et al.",
                    "year": 2025
                },
                {
                    "n": 79,
                    "title": "Identifying the Root Causes of DBMS Suboptimality",
                    "url": "https://consensus.app/papers/details/d81d280aa8e05d9099a774fb815fc973/?utm_source=claude_desktop",
                    "authors": "Sabah Currim et al.",
                    "year": 2024
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-75",
            "claim": "The optimiser picks a bad plan because its cost model is wrong",
            "grade": "folklore",
            "boundary": "The intuition behind tuning cost parameters. [1], [2] and [3] disentangle the components and find cardinality estimation dominant and the cost model comparatively unimportant",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which concurrency scheme degraded there?": [
        {
            "area": "databases",
            "claimId": "databases-21",
            "claim": "Single-version locking performs well when transactions are short and contention is low, and degrades under hotspots and long-running transactions where multi-version schemes do not",
            "grade": "moderate",
            "boundary": "Main-memory engines under a prototype, 2011. The single-version case is the one most disk-based engines no longer ship",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "High-Performance Concurrency Control Mechanisms for Main-Memory Databases",
                    "url": "https://consensus.app/papers/details/1f3d1ae8ae935a1981c55520b056318d/?utm_source=claude_desktop",
                    "authors": "P. Larson et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "Which confirmed cause is most likely here?": [
        {
            "area": "databases",
            "claimId": "databases-105",
            "claim": "Omitting a join clause returns an answer that is wrong without any error, and four cognitive causes were confirmed experimentally: working-memory load from intervening clauses, no cue in the problem statement, reuse of the single-table procedure, and never learning the procedure",
            "grade": "moderate",
            "boundary": "A 1995 experiment with a GOMS model of query writing [112]; still the clearest account of why the error recurs",
            "role": "key",
            "sources": [
                {
                    "n": 112,
                    "title": "User errors in database query composition",
                    "url": "https://consensus.app/papers/details/62fafde4b2225d359e4bc5d75c752035/?utm_source=claude_desktop",
                    "authors": "J. Smelcer",
                    "year": 1995
                }
            ]
        }
    ],
    "Which cost did the MVCC evaluation name?": [
        {
            "area": "databases",
            "claimId": "databases-20",
            "claim": "In a multi-core in-memory setting, MVCC synchronisation overhead can outweigh the benefit of multi-versioning, and version storage, garbage collection and index management each become the bottleneck under different workloads",
            "grade": "moderate",
            "boundary": "An in-memory DBMS on a multi-core server, OLTP workloads. Does not transfer to disk-based engines without [91]",
            "role": "key",
            "sources": [
                {
                    "n": 22,
                    "title": "An Empirical Evaluation of In-Memory Multi-Version Concurrency Control",
                    "url": "https://consensus.app/papers/details/44620a00f82c56e39da262af3512a15d/?utm_source=claude_desktop",
                    "authors": "Yingjun Wu et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which did 27 real applications' measurements favour?": [
        {
            "area": "databases",
            "claimId": "databases-12",
            "claim": "Fixing database-access inefficiencies in ORM applications reduces query time by up to 91 percent and page response time by up to 98 percent",
            "grade": "strong",
            "boundary": "27 Rails applications [12], two open-source and one industrial system on Hibernate [15], twelve Rails applications [11]. The percentages are best cases on fixed issues",
            "role": "key",
            "sources": [
                {
                    "n": 11,
                    "title": "How not to Structure Your Database-Backed Web Applications: A Study of Performance Bugs in the Wild",
                    "url": "https://consensus.app/papers/details/60c8bb92c8b459bba18234b0785d0c51/?utm_source=claude_desktop",
                    "authors": "Junwen Yang et al.",
                    "year": 2018
                },
                {
                    "n": 12,
                    "title": "Understanding Database Performance Inefficiencies in Real-world Web Applications",
                    "url": "https://consensus.app/papers/details/e7902119412f5e1694c97f43805f8f32/?utm_source=claude_desktop",
                    "authors": "Cong Yan et al.",
                    "year": 2017
                },
                {
                    "n": 15,
                    "title": "Detecting performance anti-patterns for applications developed using object-relational mapping",
                    "url": "https://consensus.app/papers/details/134f6bdef7d15e2f9940c470a84e8319/?utm_source=claude_desktop",
                    "authors": "T. Chen et al.",
                    "year": 2014
                }
            ]
        }
    ],
    "Which error class is hardest to notice?": [
        {
            "area": "databases",
            "claimId": "databases-104",
            "claim": "Logical errors, meaning missing joins, missing expressions, wrong comparison operators and omitted grouping or ordering columns, are the SQL errors writers fail to fix, while syntax and semantic errors are usually corrected",
            "grade": "strong",
            "boundary": "Students: 33,000 queries [108], 744 students [110] and 987 students across four cohorts [109], all in introductory database courses. Whether professionals show the same persistence is not measured",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Errors and Complications in SQL Query Formulation",
                    "url": "https://consensus.app/papers/details/987241a965a05f54abf9371335015466/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus et al.",
                    "year": 2018
                },
                {
                    "n": 109,
                    "title": "Explaining Causes Behind SQL Query Formulation Errors",
                    "url": "https://consensus.app/papers/details/80908003946f5a6986620924b81fcaad/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus",
                    "year": 2020
                },
                {
                    "n": 110,
                    "title": "What to Expect and What to Focus on in SQL Query Teaching",
                    "url": "https://consensus.app/papers/details/964ae010e5bf57e5856de6c5e8059820/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which errors did learners never manage to fix?": [
        {
            "area": "databases",
            "claimId": "databases-104",
            "claim": "Logical errors, meaning missing joins, missing expressions, wrong comparison operators and omitted grouping or ordering columns, are the SQL errors writers fail to fix, while syntax and semantic errors are usually corrected",
            "grade": "strong",
            "boundary": "Students: 33,000 queries [108], 744 students [110] and 987 students across four cohorts [109], all in introductory database courses. Whether professionals show the same persistence is not measured",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Errors and Complications in SQL Query Formulation",
                    "url": "https://consensus.app/papers/details/987241a965a05f54abf9371335015466/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus et al.",
                    "year": 2018
                },
                {
                    "n": 109,
                    "title": "Explaining Causes Behind SQL Query Formulation Errors",
                    "url": "https://consensus.app/papers/details/80908003946f5a6986620924b81fcaad/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus",
                    "year": 2020
                },
                {
                    "n": 110,
                    "title": "What to Expect and What to Focus on in SQL Query Teaching",
                    "url": "https://consensus.app/papers/details/964ae010e5bf57e5856de6c5e8059820/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which extreme did two projects reach?": [
        {
            "area": "databases",
            "claimId": "databases-42",
            "claim": "Foreign keys are scarce in open-source schemas, do not grow in step with tables, and were removed entirely from two projects' schemas",
            "grade": "moderate",
            "boundary": "Six open-source schema histories [46]; 221,171 schemas mined from GitHub SQL files [54]. Open source and public code, not enterprise",
            "role": "key",
            "sources": [
                {
                    "n": 46,
                    "title": "Schema evolution and foreign keys: a study on usage, heartbeat of change and relationship of foreign keys to table activity",
                    "url": "https://consensus.app/papers/details/cc138aa5ddf85a4db87670fe4e93ab5b/?utm_source=claude_desktop",
                    "authors": "Panos Vassiliadis et al.",
                    "year": 2019
                },
                {
                    "n": 54,
                    "title": "SchemaPile: A Large Collection of Relational Database Schemas",
                    "url": "https://consensus.app/papers/details/ca686c77641f55629fee63d7eeb8f7bf/?utm_source=claude_desktop",
                    "authors": "Till Döhmen et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which gap did observing an architect surface first?": [
        {
            "area": "databases",
            "claimId": "databases-33",
            "claim": "A database architect evolving a production schema faces impact analysis, replication of the change to other instances, and testing as unsolved problems",
            "grade": "moderate",
            "boundary": "One database architect observed through one complex PostgreSQL evolution",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Relational Database Schema Evolution: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/bd4733c3901154d48e87a8ffc8831b49/?utm_source=claude_desktop",
                    "authors": "J. Delplanque et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which granularity cut errors in an experiment?": [
        {
            "area": "databases",
            "claimId": "databases-122",
            "claim": "Identifying the impact of a schema change at the level of fields and methods rather than classes cut the time to make the change and the number of errors",
            "grade": "moderate",
            "boundary": "A controlled student experiment plus the authors' judgement on one real application, 2001, four citations [130]. The direction, not the size",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Identifying Impacts of Database Schema Changes on Applications",
                    "url": "https://consensus.app/papers/details/ec198c974e69527884e88db0c7f4da50/?utm_source=claude_desktop",
                    "authors": "Amela Karahasanovic",
                    "year": 2001
                }
            ]
        }
    ],
    "Which granularity reduced errors in the controlled experiment?": [
        {
            "area": "databases",
            "claimId": "databases-122",
            "claim": "Identifying the impact of a schema change at the level of fields and methods rather than classes cut the time to make the change and the number of errors",
            "grade": "moderate",
            "boundary": "A controlled student experiment plus the authors' judgement on one real application, 2001, four citations [130]. The direction, not the size",
            "role": "key",
            "sources": [
                {
                    "n": 130,
                    "title": "Identifying Impacts of Database Schema Changes on Applications",
                    "url": "https://consensus.app/papers/details/ec198c974e69527884e88db0c7f4da50/?utm_source=claude_desktop",
                    "authors": "Amela Karahasanovic",
                    "year": 2001
                }
            ]
        }
    ],
    "Which injection region did the study target?": [
        {
            "area": "databases",
            "claimId": "databases-38",
            "claim": "Durability bugs in production engines manifest as data loss, inconsistency, log corruption and unavailability, and are triggered by faults during file-system or kernel calls; a targeted tester found 48 unknown ones, eight with CVEs",
            "grade": "moderate",
            "boundary": "Four widely used engines for the 43 studied bugs, eight for the 48 new; fault injection at file-system and kernel calls",
            "role": "key",
            "sources": [
                {
                    "n": 42,
                    "title": "Fawkes: Finding Data Durability Bugs in DBMSs via Recovered Data State Verification",
                    "url": "https://consensus.app/papers/details/904e66f10b865e238a37d9b903a87ed7/?utm_source=claude_desktop",
                    "authors": "Zhiyong Wu et al.",
                    "year": 2025
                }
            ]
        }
    ],
    "Which kind of error is this?": [
        {
            "area": "databases",
            "claimId": "databases-104",
            "claim": "Logical errors, meaning missing joins, missing expressions, wrong comparison operators and omitted grouping or ordering columns, are the SQL errors writers fail to fix, while syntax and semantic errors are usually corrected",
            "grade": "strong",
            "boundary": "Students: 33,000 queries [108], 744 students [110] and 987 students across four cohorts [109], all in introductory database courses. Whether professionals show the same persistence is not measured",
            "role": "key",
            "sources": [
                {
                    "n": 108,
                    "title": "Errors and Complications in SQL Query Formulation",
                    "url": "https://consensus.app/papers/details/987241a965a05f54abf9371335015466/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus et al.",
                    "year": 2018
                },
                {
                    "n": 109,
                    "title": "Explaining Causes Behind SQL Query Formulation Errors",
                    "url": "https://consensus.app/papers/details/80908003946f5a6986620924b81fcaad/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus",
                    "year": 2020
                },
                {
                    "n": 110,
                    "title": "What to Expect and What to Focus on in SQL Query Teaching",
                    "url": "https://consensus.app/papers/details/964ae010e5bf57e5856de6c5e8059820/?utm_source=claude_desktop",
                    "authors": "Toni Taipalus et al.",
                    "year": 2019
                }
            ]
        }
    ],
    "Which kind of mistake was the majority?": [
        {
            "area": "databases",
            "claimId": "databases-106",
            "claim": "The majority of semantic mistakes in SQL are omissions, and most of them occur in queries that need a JOIN, a subquery or a GROUP BY",
            "grade": "moderate",
            "boundary": "160,000 query snapshots from 2,300 students over nine years [111]",
            "role": "key",
            "sources": [
                {
                    "n": 111,
                    "title": "Students' Semantic Mistakes in Writing Seven Different Types of SQL Queries",
                    "url": "https://consensus.app/papers/details/a754f68096c95e8988f5b51a22e10aca/?utm_source=claude_desktop",
                    "authors": "A. Ahadi et al.",
                    "year": 2016
                }
            ]
        }
    ],
    "Which lock caused this deadlock?": [
        {
            "area": "databases",
            "claimId": "databases-112",
            "claim": "Deadlocks in database-backed web applications span one or many HTTP requests and arise from locks the application requests explicitly and from locks the engine takes implicitly during query execution",
            "grade": "moderate",
            "boundary": "49 deadlocks collected from real-world web applications across programming paradigms [119]; a characterisation, not a frequency",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "A Characteristic Study of Deadlocks in Database-Backed Web Applications",
                    "url": "https://consensus.app/papers/details/57e7a4997bad53dfbf0f8b78f348d894/?utm_source=claude_desktop",
                    "authors": "Zhengyi Qiu et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which lock source did developers find hardest to see?": [
        {
            "area": "databases",
            "claimId": "databases-112",
            "claim": "Deadlocks in database-backed web applications span one or many HTTP requests and arise from locks the application requests explicitly and from locks the engine takes implicitly during query execution",
            "grade": "moderate",
            "boundary": "49 deadlocks collected from real-world web applications across programming paradigms [119]; a characterisation, not a frequency",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "A Characteristic Study of Deadlocks in Database-Backed Web Applications",
                    "url": "https://consensus.app/papers/details/57e7a4997bad53dfbf0f8b78f348d894/?utm_source=claude_desktop",
                    "authors": "Zhengyi Qiu et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which lock sources did the characterisation say to cover?": [
        {
            "area": "databases",
            "claimId": "databases-112",
            "claim": "Deadlocks in database-backed web applications span one or many HTTP requests and arise from locks the application requests explicitly and from locks the engine takes implicitly during query execution",
            "grade": "moderate",
            "boundary": "49 deadlocks collected from real-world web applications across programming paradigms [119]; a characterisation, not a frequency",
            "role": "key",
            "sources": [
                {
                    "n": 119,
                    "title": "A Characteristic Study of Deadlocks in Database-Backed Web Applications",
                    "url": "https://consensus.app/papers/details/57e7a4997bad53dfbf0f8b78f348d894/?utm_source=claude_desktop",
                    "authors": "Zhengyi Qiu et al.",
                    "year": 2021
                }
            ]
        }
    ],
    "Which mismatches did the six-engine study find?": [
        {
            "area": "databases",
            "claimId": "databases-68",
            "claim": "All six popular engines tested delivered less than expected on NVMe storage, because their I/O size, parallelism and sequentiality assumptions were tuned for older devices",
            "grade": "moderate",
            "boundary": "Six popular databases on NVMe SSDs via configuration tuning; 17 mismatches reported and 15 confirmed",
            "role": "key",
            "sources": [
                {
                    "n": 78,
                    "title": "When Database Meets New Storage Devices: Understanding and Exposing Performance Mismatches via Configurations",
                    "url": "https://consensus.app/papers/details/4e6ffcf1a9c35b9f9f5626f331ce066f/?utm_source=claude_desktop",
                    "authors": "Haochen He et al.",
                    "year": 2023
                }
            ]
        }
    ],
    "Which pagination method causes that under concurrent inserts?": [
        {
            "area": "databases",
            "claimId": "databases-103",
            "claim": "Offset pagination degrades as the page number grows and becomes unstable under concurrent modification, while cursor pagination over an index keeps latency independent of the page position",
            "grade": "moderate",
            "boundary": "One zero-citation experiment on PostgreSQL and MongoDB through an NPM package [107]. The direction is the well-known one; the study is the only measurement returned",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "A Generalized Method for Cursor-Based Pagination in Heterogeneous Database Systems",
                    "url": "https://consensus.app/papers/details/77b89f8ea85c5667beaa7c20409fd3eb/?utm_source=claude_desktop",
                    "authors": "A. Stepanenko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which plan-selection rule tolerates that?": [
        {
            "area": "databases",
            "claimId": "databases-09",
            "claim": "Choosing the plan that is robust to estimation error, rather than the plan with the lowest estimated cost, gives up to a 3.49x speedup on real and synthetic benchmarks",
            "grade": "moderate",
            "boundary": "Real-world and synthetic benchmarks on one research prototype; the 3.49x is a maximum, not a typical gain",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Robustness Metrics for Relational Query Execution Plans",
                    "url": "https://consensus.app/papers/details/66f4e714b96d5f47a717fbecdbe77747/?utm_source=claude_desktop",
                    "authors": "Florian Wolf et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which problem did the observed architect face?": [
        {
            "area": "databases",
            "claimId": "databases-33",
            "claim": "A database architect evolving a production schema faces impact analysis, replication of the change to other instances, and testing as unsolved problems",
            "grade": "moderate",
            "boundary": "One database architect observed through one complex PostgreSQL evolution",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Relational Database Schema Evolution: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/bd4733c3901154d48e87a8ffc8831b49/?utm_source=claude_desktop",
                    "authors": "J. Delplanque et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which property did cursor pagination measure that offset lacked?": [
        {
            "area": "databases",
            "claimId": "databases-103",
            "claim": "Offset pagination degrades as the page number grows and becomes unstable under concurrent modification, while cursor pagination over an index keeps latency independent of the page position",
            "grade": "moderate",
            "boundary": "One zero-citation experiment on PostgreSQL and MongoDB through an NPM package [107]. The direction is the well-known one; the study is the only measurement returned",
            "role": "key",
            "sources": [
                {
                    "n": 107,
                    "title": "A Generalized Method for Cursor-Based Pagination in Heterogeneous Database Systems",
                    "url": "https://consensus.app/papers/details/77b89f8ea85c5667beaa7c20409fd3eb/?utm_source=claude_desktop",
                    "authors": "A. Stepanenko et al.",
                    "year": 2026
                }
            ]
        }
    ],
    "Which root-cause category was most common?": [
        {
            "area": "databases",
            "claimId": "databases-16",
            "claim": "Across 423 database-access bugs in seven Java applications, SQL query, schema and API bugs cover 84 percent; SQL query bugs dominate with JDBC and API bugs dominate with Hibernate",
            "grade": "moderate",
            "boundary": "Seven large Java open-source applications on MySQL or PostgreSQL, 423 manually classified bugs",
            "role": "key",
            "sources": [
                {
                    "n": 18,
                    "title": "An Empirical Study on the Characteristics of Database Access Bugs in Java Applications",
                    "url": "https://consensus.app/papers/details/cdbb915bbbdc525f8fe71330b1d84fe6/?utm_source=claude_desktop",
                    "authors": "Wei Liu et al.",
                    "year": 2024
                }
            ]
        }
    ],
    "Which rows does it keep unique?": [
        {
            "area": "databases",
            "claimId": "databases-102",
            "claim": "A UNIQUE constraint over nullable columns guarantees uniqueness only for rows with no null in those columns, so it is a possible key and not a certain one, and certain keys with nulls do occur in real databases",
            "grade": "moderate",
            "boundary": "A semantic result about the SQL standard with experiments on real-world tables [105]",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Possible and Certain SQL Key",
                    "url": "https://consensus.app/papers/details/7a23a9a0e5695f0985e5b25dda86f880/?utm_source=claude_desktop",
                    "authors": "Henning Köhler et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which rows does the guarantee skip?": [
        {
            "area": "databases",
            "claimId": "databases-102",
            "claim": "A UNIQUE constraint over nullable columns guarantees uniqueness only for rows with no null in those columns, so it is a possible key and not a certain one, and certain keys with nulls do occur in real databases",
            "grade": "moderate",
            "boundary": "A semantic result about the SQL standard with experiments on real-world tables [105]",
            "role": "key",
            "sources": [
                {
                    "n": 105,
                    "title": "Possible and Certain SQL Key",
                    "url": "https://consensus.app/papers/details/7a23a9a0e5695f0985e5b25dda86f880/?utm_source=claude_desktop",
                    "authors": "Henning Köhler et al.",
                    "year": 2015
                }
            ]
        }
    ],
    "Which schema smell was most frequent?": [
        {
            "area": "databases",
            "claimId": "databases-53",
            "claim": "Index abuse is the most frequent database schema smell across 2,925 production systems, and using an ORM does not immunise an application from schema smells",
            "grade": "moderate",
            "boundary": "357 industrial and 2,568 open-source systems, 629 million lines, via the DbDeo tool. Index abuse is the smell of too many or wrong indexes, detected statically",
            "role": "key",
            "sources": [
                {
                    "n": 57,
                    "title": "Smelly Relations: Measuring and Understanding Database Schema Quality",
                    "url": "https://consensus.app/papers/details/c3aa95c40ec45f23a104f171db23a11f/?utm_source=claude_desktop",
                    "authors": "Tushar Sharma et al.",
                    "year": 2017
                }
            ]
        }
    ],
    "Which scheme was less sensitive to long transactions?": [
        {
            "area": "databases",
            "claimId": "databases-21",
            "claim": "Single-version locking performs well when transactions are short and contention is low, and degrades under hotspots and long-running transactions where multi-version schemes do not",
            "grade": "moderate",
            "boundary": "Main-memory engines under a prototype, 2011. The single-version case is the one most disk-based engines no longer ship",
            "role": "key",
            "sources": [
                {
                    "n": 23,
                    "title": "High-Performance Concurrency Control Mechanisms for Main-Memory Databases",
                    "url": "https://consensus.app/papers/details/1f3d1ae8ae935a1981c55520b056318d/?utm_source=claude_desktop",
                    "authors": "P. Larson et al.",
                    "year": 2011
                }
            ]
        }
    ],
    "Which selection rule gave measured speedups?": [
        {
            "area": "databases",
            "claimId": "databases-09",
            "claim": "Choosing the plan that is robust to estimation error, rather than the plan with the lowest estimated cost, gives up to a 3.49x speedup on real and synthetic benchmarks",
            "grade": "moderate",
            "boundary": "Real-world and synthetic benchmarks on one research prototype; the 3.49x is a maximum, not a typical gain",
            "role": "key",
            "sources": [
                {
                    "n": 10,
                    "title": "Robustness Metrics for Relational Query Execution Plans",
                    "url": "https://consensus.app/papers/details/66f4e714b96d5f47a717fbecdbe77747/?utm_source=claude_desktop",
                    "authors": "Florian Wolf et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which structural property predicted heavy updates?": [
        {
            "area": "databases",
            "claimId": "databases-48",
            "claim": "Tables not involved in any foreign key tend to see few or no schema updates; the tables with many foreign keys are born early and are the ones heavily updated",
            "grade": "moderate",
            "boundary": "Open-source schema histories modelled as graphs; correlational, with no causal direction established",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "A Study on the Effect of a Table's Involvement in Foreign Keys to its Schema Evolution",
                    "url": "https://consensus.app/papers/details/4204be922a485c7b8b86d5511b4916cc/?utm_source=claude_desktop",
                    "authors": "K. Dimolikas et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which structure was the first to contend?": [
        {
            "area": "databases",
            "claimId": "databases-119",
            "claim": "On multicore hardware the centralised lock manager is the first contended component in an engine, and bypassing it for hot locks or assigning work by data rather than by thread raised throughput up to 4.8 times",
            "grade": "moderate",
            "boundary": "Shore-MT prototypes on 2009 and 2010 multicore hardware [127][128]; engine internals, not application code",
            "role": "key",
            "sources": [
                {
                    "n": 127,
                    "title": "Improving OLTP Scalability using Speculative Lock Inheritance",
                    "url": "https://consensus.app/papers/details/1bbb92e9b9985169b013162fb62f7e59/?utm_source=claude_desktop",
                    "authors": "Ryan Johnson et al.",
                    "year": 2009
                },
                {
                    "n": 128,
                    "title": "Data-oriented transaction execution",
                    "url": "https://consensus.app/papers/details/8a16bf8cc66d5c509fc7bea9b16cd119/?utm_source=claude_desktop",
                    "authors": "Ippokratis Pandis et al.",
                    "year": 2010
                }
            ]
        }
    ],
    "Which tables change most over time?": [
        {
            "area": "databases",
            "claimId": "databases-48",
            "claim": "Tables not involved in any foreign key tend to see few or no schema updates; the tables with many foreign keys are born early and are the ones heavily updated",
            "grade": "moderate",
            "boundary": "Open-source schema histories modelled as graphs; correlational, with no causal direction established",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "A Study on the Effect of a Table's Involvement in Foreign Keys to its Schema Evolution",
                    "url": "https://consensus.app/papers/details/4204be922a485c7b8b86d5511b4916cc/?utm_source=claude_desktop",
                    "authors": "K. Dimolikas et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which tables changed most in the histories?": [
        {
            "area": "databases",
            "claimId": "databases-48",
            "claim": "Tables not involved in any foreign key tend to see few or no schema updates; the tables with many foreign keys are born early and are the ones heavily updated",
            "grade": "moderate",
            "boundary": "Open-source schema histories modelled as graphs; correlational, with no causal direction established",
            "role": "key",
            "sources": [
                {
                    "n": 52,
                    "title": "A Study on the Effect of a Table's Involvement in Foreign Keys to its Schema Evolution",
                    "url": "https://consensus.app/papers/details/4204be922a485c7b8b86d5511b4916cc/?utm_source=claude_desktop",
                    "authors": "K. Dimolikas et al.",
                    "year": 2020
                }
            ]
        }
    ],
    "Which task stayed unsolved by tooling?": [
        {
            "area": "databases",
            "claimId": "databases-33",
            "claim": "A database architect evolving a production schema faces impact analysis, replication of the change to other instances, and testing as unsolved problems",
            "grade": "moderate",
            "boundary": "One database architect observed through one complex PostgreSQL evolution",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Relational Database Schema Evolution: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/bd4733c3901154d48e87a8ffc8831b49/?utm_source=claude_desktop",
                    "authors": "J. Delplanque et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Which test criterion caught the most seeded faults?": [
        {
            "area": "databases",
            "claimId": "databases-95",
            "claim": "Tests for a schema's integrity constraints kill from 12 percent of seeded constraint faults under the simplest coverage criterion to 96 percent under the most advanced, and little work tests constraints at all despite industry advice",
            "grade": "moderate",
            "boundary": "HyperSQL, PostgreSQL and SQLite over 34 schemas via mutation analysis; vendors interpret the SQL standard differently, so the criteria account for engine semantics [96][97]; [106] names the flaw kinds: incomplete primary keys, wrong foreign keys, omitted NOT NULL",
            "role": "key",
            "sources": [
                {
                    "n": 96,
                    "title": "The Effectiveness of Test Coverage Criteria for Relational Database Schema Integrity Constraints",
                    "url": "https://consensus.app/papers/details/ca49f1167da55242bc5a358681e9eb32/?utm_source=claude_desktop",
                    "authors": "Phil McMinn et al.",
                    "year": 2015
                },
                {
                    "n": 97,
                    "title": "Automatic Detection and Removal of Ineffective Mutants for the Mutation Analysis of Relational Database Schemas",
                    "url": "https://consensus.app/papers/details/14092413b6685ca2ac9a8bead6521774/?utm_source=claude_desktop",
                    "authors": "Phil McMinn et al.",
                    "year": 2019
                },
                {
                    "n": 106,
                    "title": "Search-Based Testing of Relational Schema Integrity Constraints Across Multiple Database Management Systems",
                    "url": "https://consensus.app/papers/details/7df137de77145fcaa56f85ce326e7606/?utm_source=claude_desktop",
                    "authors": "Gregory M. Kapfhammer et al.",
                    "year": 2013
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-96",
            "claim": "A declared constraint needs no test, because the engine enforces it",
            "grade": "folklore",
            "boundary": "The engine enforces the constraint that was written. [96] shows written constraints carry faults that only the advanced coverage criteria find, and [97] found tests for 27 of 34 schemas killing fewer than all non-equivalent mutants",
            "role": "distractor",
            "sources": []
        }
    ],
    "Which unsolved problem did an observed architect hit next?": [
        {
            "area": "databases",
            "claimId": "databases-33",
            "claim": "A database architect evolving a production schema faces impact analysis, replication of the change to other instances, and testing as unsolved problems",
            "grade": "moderate",
            "boundary": "One database architect observed through one complex PostgreSQL evolution",
            "role": "key",
            "sources": [
                {
                    "n": 37,
                    "title": "Relational Database Schema Evolution: An Industrial Case Study",
                    "url": "https://consensus.app/papers/details/bd4733c3901154d48e87a8ffc8831b49/?utm_source=claude_desktop",
                    "authors": "J. Delplanque et al.",
                    "year": 2018
                }
            ]
        }
    ],
    "Why does schema evolution stay error-prone there?": [
        {
            "area": "databases",
            "claimId": "databases-63",
            "claim": "Schema evolution remains error-prone and time-consuming for lack of tooling: Wikipedia alone went through more than 170 schema versions, and 15 evolution histories hold almost 2,000 schema changes",
            "grade": "moderate",
            "boundary": "Wikipedia and public scientific databases [70]; 15 evolution histories and almost 2,000 steps [69]",
            "role": "key",
            "sources": [
                {
                    "n": 69,
                    "title": "Automating the database schema evolution process",
                    "url": "https://consensus.app/papers/details/9ee745b919db5de197c796c16849f6fc/?utm_source=claude_desktop",
                    "authors": "C. Curino et al.",
                    "year": 2013
                },
                {
                    "n": 70,
                    "title": "Graceful database schema evolution: the PRISM workbench",
                    "url": "https://consensus.app/papers/details/6315b72fad615acc88849e95f73c716a/?utm_source=claude_desktop",
                    "authors": "C. Curino et al.",
                    "year": 2008
                }
            ]
        }
    ],
    "Why does the model say to minimise lock requests?": [
        {
            "area": "databases",
            "claimId": "databases-118",
            "claim": "Data contention grows with the square of the number of lock requests a transaction makes, so transactions minimise their lock requests, and blocking on conflicts puts an upper bound on throughput",
            "grade": "moderate",
            "boundary": "A 1985 analytic model validated by simulation for transactions of up to twenty locks [126]. The rule of thumb survives; the constants do not",
            "role": "key",
            "sources": [
                {
                    "n": 126,
                    "title": "Locking performance in centralized databases",
                    "url": "https://consensus.app/papers/details/fd3f648aaa91550e9c59e0d26d141fdb/?utm_source=claude_desktop",
                    "authors": "Y. Tay et al.",
                    "year": 1985
                }
            ]
        }
    ],
    "Why does the retry not restore durability?": [
        {
            "area": "databases",
            "claimId": "databases-35",
            "claim": "No widely used storage engine handles a failed fsync sufficiently: PostgreSQL, LMDB, LevelDB, SQLite and Redis can all lose or corrupt data, because the file system marks the pages clean",
            "grade": "moderate",
            "boundary": "ext4, XFS and Btrfs on Linux, and the engine versions current in 2020. Engines have since changed their fsync handling in response",
            "role": "key",
            "sources": [
                {
                    "n": 39,
                    "title": "Can Applications Recover from fsync Failures?",
                    "url": "https://consensus.app/papers/details/d688672f86f256b78b1d4d411d0e0114/?utm_source=claude_desktop",
                    "authors": "Anthony Rebello et al.",
                    "year": 2021
                }
            ]
        },
        {
            "area": "databases",
            "claimId": "databases-81",
            "claim": "A write that has returned from fsync is durable",
            "grade": "folklore",
            "boundary": "The contract every engine relies on. [39] finds no engine handles a failed fsync sufficiently, and [40] induced data loss in all eight engines tested under power faults",
            "role": "distractor",
            "sources": []
        }
    ],
};
