# Databases — Practice Evidence

- **Area:** `databases`
- **Banks:** `domain/src/databases_questions/{application_developer,backend_engineer,database_engineer,principal_data_engineer}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-09-13

Opened by QUIZ-266, the first ticket of E22. All four tiers are in scope, on the
same reasoning `software_testing`, `security`, `system_design` and
`observability` use: every candidate starts at the entry tier and most never
leave it.

**The boundary that bounds this ledger.** Part of the databases bank is
definitional: what a primary key guarantees, what NULL means, what GROUP BY
does. None of that is an empirical claim and none of it belongs here. What has
literature is **what happens when an engine or an application meets a real
workload**: which component of the optimiser picks the bad plan, what an ORM
costs in production, whether the constraints a schema declares are the ones an
application relies on, what a schema change does to the code around it, and
whether a committed write survives the crash it was promised to survive.

**The boundary with the system design ledger.** ADR 0003 gives system design
every claim on consistency across replicas, CAP, whether an engine honours the
isolation level it advertises, and which level a workload needs
(`system_design-14` to `-20`, `-43`, `-78` to `-83`). This ledger keeps the
mechanism inside one engine: what a lock, a snapshot, a version chain and a
deadlock detector do to a workload, and what an application-level check does
under concurrent writes. **A claim that cites a source already in the system
design ledger belongs to system design**, and none below does.

**The six candidate lines the L1 pass was aimed at**, from E22: Queries & SQL,
Indexes & Query Plans, Schema Design & Constraints, Transactions & Concurrency
Control, Schema Change & Migrations, Storage & Durability. The L2 pass graded
every claim and counted the keyable ones per line: the count is six, and it is
recorded under `## Open gaps`.

**The supply is deeper than E22 assumed.** Two passes returned 73 graded
claims, 71 of them keyable, at about 36 keyable claims a pass. Every candidate
line holds between nine and sixteen keyable claims after two passes. The
transactions probe passed at L1 and holds at L2: nothing in the line cites a
system design source, and its literature (application-level integrity,
deadlock diagnosis, MVCC and long transactions) is a different body from the
isolation-anomaly checkers system design grades.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| databases-01 | Cardinality estimation errors are the dominant cause of poor query plans; the cost model and the plan enumeration strategy matter far less | strong | — | [1][2][3][79] | — |
| databases-02 | Every industrial cardinality estimator routinely produces large errors on join-crossing correlated predicates; table sampling solves the single-table case only | moderate | — | [1][2] | — |
| databases-03 | Exhaustive plan enumeration improves query performance even when the cardinality estimates feeding it are wrong | moderate | — | [1][2] | — |
| databases-04 | Without indexes, cardinality estimates have marginal impact on plan quality; with indexes, a wrong estimate picks the wrong physical operator even when the join order is right | moderate | — | [7] | — |
| databases-05 | If estimation error is bounded by a factor q, the chosen plan costs at most q to the fourth power more than the optimal plan | moderate | — | [8] | — |
| databases-06 | Estimation accuracy measured by q-error does not predict plan quality: an estimator with worse accuracy can produce cheaper plans and faster runtimes | moderate | — | [4][9] | — |
| databases-07 | Learned cardinality estimators are more accurate than histograms and sampling but cannot keep up with frequent data updates, and their errors become unpredictable when correlation, skew or domain size changes | moderate | — | [6] | — |
| databases-08 | Adaptive joins and bitmap filtering reduce the latency cost of a bad plan, so the sensitivity of plan quality to cardinality error depends on the engine's execution techniques | moderate | — | [5] | — |
| databases-09 | Choosing the plan that is robust to estimation error, rather than the plan with the lowest estimated cost, gives up to a 3.49x speedup on real and synthetic benchmarks | moderate | — | [10] | — |
| databases-10 | Nine ORM performance anti-patterns account for more than 200 performance issues across twelve real applications, and fixing 64 of them gave a median 2x speedup with fewer than five lines changed in most cases | moderate | — | [11] | — |
| databases-11 | The N+1 query pattern is prevalent in ORM applications, and batching the N queries into one improves performance by up to 7.67x, with the gain growing as the database grows | moderate | — | [14] | — |
| databases-12 | Fixing database-access inefficiencies in ORM applications reduces query time by up to 91 percent and page response time by up to 98 percent | strong | — | [11][12][15] | — |
| databases-13 | The performance impact of an ORM anti-pattern depends on the workload and the database settings, and some anti-patterns are specific to one framework or language | moderate | — | [13] | — |
| databases-14 | The literature catalogues 24 known database-access performance anti-patterns, and applications using raw SQL interfaces exhibit ten more that ORM-focused studies missed | moderate | — | [16] | — |
| databases-15 | Database practitioners report difficulty tuning ORM tools and distrust of their effectiveness, and ORM-generated queries measure worse than hand-written SQL on a benchmark | moderate | — | [17][55] | — |
| databases-16 | Across 423 database-access bugs in seven Java applications, SQL query, schema and API bugs cover 84 percent; SQL query bugs dominate with JDBC and API bugs dominate with Hibernate | moderate | — | [18] | — |
| databases-17 | ORM configuration changes both performance and energy consumption on a TPC-C workload, so the default configuration is not the efficient one | moderate | — | [19] | — |
| databases-18 | Application-level (feral) invariants are 37 times more used than transactions in Rails applications; up to 87 percent of them by usage hold, and the rest can corrupt data under concurrent writes | moderate | — | [20] | — |
| databases-19 | Removing eighteen deadlocks found in two ORM-based e-commerce applications improved throughput by up to 39.5x | moderate | — | [21] | — |
| databases-20 | In a multi-core in-memory setting, MVCC synchronisation overhead can outweigh the benefit of multi-versioning, and version storage, garbage collection and index management each become the bottleneck under different workloads | moderate | — | [22] | — |
| databases-21 | Single-version locking performs well when transactions are short and contention is low, and degrades under hotspots and long-running transactions where multi-version schemes do not | moderate | — | [23] | — |
| databases-22 | Implementation choices unrelated to the concurrency control protocol explain much of the reported performance difference between optimistic and multi-version control | moderate | — | [24] | — |
| databases-23 | One long-running transaction stops multi-version garbage collection from reclaiming old versions, and the latest MySQL and PostgreSQL are still vulnerable to it | moderate | — | [25][26] | — |
| databases-24 | Serializable execution on a multi-version engine can cost very little over snapshot isolation | moderate | — | [27] | — |
| databases-25 | Faulty transaction processing in production engines produces incorrect database states: 140 bugs across six engines, and a serial-schedule oracle found 22 new violations in their latest versions | moderate | — | [28][29] | — |
| databases-26 | Multi-version algorithms improve concurrency despite the extra disk reads for old versions, and the cost of maintaining versions decides whether the benefit survives | moderate | — | [30] | — |
| databases-27 | Schemas evolve frequently through an application's life, schema changes induce significant code changes, and 80 percent of the changes fall on 20 to 30 percent of the tables while about 40 percent of tables never change | moderate | — | [31] | — |
| databases-28 | Only a small number of 195 open-source projects evolve their schema and their code in sync; schema change comes early in a project's life and slows sharply after five years | moderate | — | [32][33] | — |
| databases-29 | Referential integrity constraints and stored procedures are rarely used in the open-source database applications studied | moderate | — | [31] | — |
| databases-30 | Evolving an application separately from its database or its storage format causes data loss, program failure or degraded performance | moderate | — | [34] | — |
| databases-31 | Queries built at runtime through string concatenation or an ORM make adapting the program to a schema change harder, and the inconsistencies that result cause program failures | moderate | — | [35] | — |
| databases-32 | Blocking schema-change operations were very common across 1,499 changes over six years in one industrial system, and not all of them caused observable downtime | moderate | — | [36] | — |
| databases-33 | A database architect evolving a production schema faces impact analysis, replication of the change to other instances, and testing as unsolved problems | moderate | — | [37] | — |
| databases-34 | Schema change patterns and frequency in embedded databases differ from those in enterprise databases | moderate | — | [38] | — |
| databases-35 | No widely used storage engine handles a failed fsync sufficiently: PostgreSQL, LMDB, LevelDB, SQLite and Redis can all lose or corrupt data, because the file system marks the pages clean | moderate | — | [39] | — |
| databases-36 | All eight widely used databases tested exhibited ACID violations under simulated power faults, and data loss was reproducibly induced in the commercial ones | moderate | — | [40] | — |
| databases-37 | The correctness of an application's crash-consistency protocol depends on persistence properties that vary widely across six Linux file systems, and eleven widely used systems carried 60 crash vulnerabilities between them | moderate | — | [41] | — |
| databases-38 | Durability bugs in production engines manifest as data loss, inconsistency, log corruption and unavailability, and are triggered by faults during file-system or kernel calls; a targeted tester found 48 unknown ones, eight with CVEs | moderate | — | [42] | — |
| databases-39 | Injecting lost and torn writes reproduces known durability bugs and finds new ones in PostgreSQL, etcd, ZooKeeper, Redis and LevelDB | moderate | — | [43] | — |
| databases-40 | Most reported file-system crash-consistency bugs reproduce with three or fewer operations on a fresh file system, and all of them follow an fsync-related call | moderate | — | [44] | — |
| databases-41 | Crash recovery mechanisms such as write-ahead logging are themselves a source of bugs: 103 crash-recovery bugs across four distributed stores | moderate | — | [45] | — |
| databases-42 | Foreign keys are scarce in open-source schemas, do not grow in step with tables, and were removed entirely from two projects' schemas | moderate | — | [46][54] | — |
| databases-43 | In decision-support databases the extra volume from a lower normal form costs more than the reduced joins save, even for small databases, on three relational servers | moderate | — | [47] | — |
| databases-44 | Normalising a real dataset from 1NF to 2NF cut disk size by 10 percent, raised throughput fourfold and cut energy per transaction by 74 percent; further normalisation to 4NF gained little | moderate | — | [48] | — |
| databases-45 | Full denormalisation degraded PostgreSQL read performance by 1.95x to 2.91x on TPC-H queries, because wider rows cut page density and multiplied block reads, while composite indexes on the normalised schema matched or beat both | moderate | — | [49] | — |
| databases-46 | Moderate denormalisation of a 3NF manufacturing-execution schema cut response time by 99 percent and raised throughput 97 percent in a load test | contested | Contradicted by [47], [48] and [49], each of which measured the redundancy penalty outrunning the join saving. The boundary is whether the wider rows still fit the buffer pool, and [50] does not report it | [50] | — |
| databases-47 | Classical normalisation theory assumes no duplicates and no nulls, so it does not fit real SQL data, and some SQL schemas cannot be brought into Boyce-Codd normal form | moderate | — | [51] | — |
| databases-48 | Tables not involved in any foreign key tend to see few or no schema updates; the tables with many foreign keys are born early and are the ones heavily updated | moderate | — | [52] | — |
| databases-49 | Foreign key constraints have a negligible effect on raw SQL query performance, within experimental variance | moderate | — | [55] | — |
| databases-50 | Across 221,171 real schemas on GitHub, 1.7 million tables carry about 700 thousand foreign key relationships, so most tables declare none | moderate | — | [54] | — |
| databases-51 | Application developers building on schema-free NoSQL stores still carry an implicit schema, and its design and evolution can be extracted from their code | moderate | — | [53] | — |
| databases-52 | SQL code smells are prevalent and persistent in data-intensive projects: across 150 projects they are introduced early, left unfixed, and associated with bugs more weakly than traditional smells | moderate | — | [56][59] | — |
| databases-53 | Index abuse is the most frequent database schema smell across 2,925 production systems, and using an ORM does not immunise an application from schema smells | moderate | — | [57] | — |
| databases-54 | SQL development tasks take significantly longer to complete and need significantly more code changes than tasks without SQL, across 20 Apache projects | moderate | — | [58] | — |
| databases-55 | Continuous automatic index management on customer workloads found a 15 percent performance gain and a 60 percent space reclamation potential from dropping unused indexes | moderate | — | [60] | — |
| databases-56 | Index selection algorithms differ widely in solution quality and runtime, and none dominates across the Join Order, TPC-H and TPC-DS benchmarks | moderate | — | [61] | — |
| databases-57 | An index costs 5 to 15 percent additional storage and imposes maintenance work on every change to the indexed table, which is why index tuning has to estimate maintenance cost for write-heavy workloads | moderate | — | [62][63] | — |
| databases-58 | On disk, the B+-tree performs well across workload types and datasets, and a learned index beats it only on a specific workload | moderate | — | [64] | — |
| databases-59 | A schema change that needs a full table lock can be run with zero downtime by keeping both schema versions live and migrating the data underneath, at acceptable overhead, across 95 industrial evolution scenarios | moderate | — | [65] | — |
| databases-60 | Many common schema changes cause anomalies and corruption in a distributed store unless they are replaced by a sequence of changes in which every server is at most one schema version behind | moderate | — | [66] | — |
| databases-61 | Migrating data lazily on access lets a backwards-incompatible schema migration proceed with near-invisible impact on transaction throughput and latency | moderate | — | [67][87] | — |
| databases-62 | Synchronising a schema change with concurrent queries can leave data inaccessible for minutes or hours under long-running queries, and versioning the metadata removes the synchronisation | moderate | — | [68] | — |
| databases-63 | Schema evolution remains error-prone and time-consuming for lack of tooling: Wikipedia alone went through more than 170 schema versions, and 15 evolution histories hold almost 2,000 schema changes | moderate | — | [69][70] | — |
| databases-64 | On ordinary storage an LSM-tree has lower write amplification and space cost than a B-tree, and the gap closes on hardware with built-in transparent compression | moderate | — | [71] | — |
| databases-65 | The compaction strategy decides an LSM engine's write amplification, throughput, lookup cost and space, and most engines ship one hand-picked strategy | moderate | — | [72] | — |
| databases-66 | LSM-based engines suffer write stalls and large performance variance from the mismatch between fast in-memory writes and slow background I/O | moderate | — | [73] | — |
| databases-67 | Published engine benchmarks are usually run in ways that do not reflect real use and are reported in too little detail to replicate, and small changes to settings reverse their conclusions | strong | — | [75][76][77] | — |
| databases-68 | All six popular engines tested delivered less than expected on NVMe storage, because their I/O size, parallelism and sequentiality assumptions were tuned for older devices | moderate | — | [78] | — |
| databases-69 | The prevalence of empirically suboptimal plans correlates with the number of operators an engine supports, across four engines and over a million executions | moderate | — | [79][80] | — |
| databases-70 | Java-based benchmark harnesses distort tail-latency observations, and the usual focus on throughput hides it | moderate | — | [81] | — |
| databases-71 | Thread-pool and connection-pool sizes significantly affect an n-tier application's performance at high utilisation, and a size that is right on one hardware configuration is over- or under-allocated on a slightly different one | moderate | — | [82][83] | — |
| databases-72 | A small connection pool beats a large one: five connections an instance gave the best latency in a three-instance service, and a pooler in front of PostgreSQL cut host CPU by 15 percent and memory by 25 to 50 percent | moderate | — | [84][85] | — |
| databases-73 | Buffer-pool memory is the usual bottleneck of a cloud OLTP instance, and tuning it per instance cut memory 17 percent across 10,000 production instances without breaching response-time limits | moderate | — | [86] | — |
| databases-74 | An index is free: it speeds up reads and costs nothing on writes | folklore | The belief behind index abuse, the most frequent schema smell in [57]. [62] and [63] measure the storage and maintenance cost, and [60] found a 60 percent space reclamation potential in unused indexes | — | — |
| databases-75 | The optimiser picks a bad plan because its cost model is wrong | folklore | The intuition behind tuning cost parameters. [1], [2] and [3] disentangle the components and find cardinality estimation dominant and the cost model comparatively unimportant | — | — |
| databases-76 | A more accurate cardinality estimator always produces a better plan | folklore | The assumption behind ranking estimators by q-error. [4] and [9] show an estimator with worse accuracy producing cheaper plans and faster runtimes | — | — |
| databases-77 | Denormalising a schema always makes reads faster | folklore | The stated reason for most denormalisation. [47], [48] and [49] each measured the redundancy penalty outrunning the join saving; only [50] found the belief holding, and it did not report the buffer-pool boundary | — | — |
| databases-78 | Foreign key constraints slow queries down, so drop them for performance | folklore | One of the reasons foreign keys are scarce in [46] and [54]. [55] measures the query-time difference as within experimental variance | — | — |
| databases-79 | An ORM hides the database, so the developer need not know what queries it generates | folklore | The framework's selling point. [11], [14] and [15] find the queries it generates are the performance bugs, and [57] finds ORM use does not prevent schema smells | — | — |
| databases-80 | Serializable isolation is too slow to use in production | folklore | The reason engines default to weaker levels. [27] measures serializable execution on a multi-version engine at very little cost over snapshot isolation | — | — |
| databases-81 | A write that has returned from fsync is durable | folklore | The contract every engine relies on. [39] finds no engine handles a failed fsync sufficiently, and [40] induced data loss in all eight engines tested under power faults | — | — |
| databases-82 | An application-level uniqueness or presence check is as safe as a database constraint | folklore | The practice [20] measures as 37 times more common than transactions; a measured share of those checks corrupts data under concurrent writes | — | — |
| databases-83 | A schema change is a one-line ALTER TABLE that is safe to run at any time | folklore | [36] found blocking operations very common over six years of one system's changes, and [68] records synchronisation leaving data inaccessible for minutes or hours | — | — |
| databases-84 | An LSM-tree is always the better engine for writes and a B-tree for reads | folklore | The received design rule. [71] closes the write-amplification gap on compressing hardware, and [73] and [66] record the write stalls the rule omits | — | — |
| databases-85 | A published benchmark comparing engines tells you which engine is faster for your workload | folklore | [76] finds the comparisons run in ways that do not reflect real use, and [77] finds their conclusions reverse under different settings | — | — |
| databases-86 | A bigger connection pool gives more throughput | folklore | [84] found five connections an instance best, and [82] found the right pool size changes with the hardware and can be an over-allocation | — | — |
| databases-87 | A schema-free NoSQL store means the application has no schema to evolve | folklore | [51] extracts the implicit schema and its evolution history from ten applications' code | — | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-09-13 | L1 | 6 | 51 claims, ungraded |
| 2 | 2026-09-13 | L2 | 6 | 22 graded claims and 14 folklore rows; all 51 earlier claims graded |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `query optimizer cardinality estimation errors plan quality empirical evaluation`
- `ORM performance anti-patterns database-backed web applications empirical study`
- `database schema evolution co-evolution application code empirical study`
- `database crash consistency fsync failure durability bugs empirical study`
- `multi-version concurrency control locking contention long-running transactions performance empirical evaluation`
- `relational schema design normalization denormalization foreign key constraints empirical study`
- `index maintenance overhead write throughput unused redundant indexes empirical`
- `SQL code smells anti-patterns hand-written queries prevalence empirical study`
- `online schema change zero-downtime database migration production practice`
- `LSM-tree versus B-tree storage engine write amplification read performance empirical comparison`
- `developers beliefs database performance misconceptions contradicted by measurement`
- `database connection pool size throughput latency empirical evaluation`

## Open gaps

**The count is six.** Keyable claims by line after two passes, counted by hand
against the ledger, since the bank's tags do not carry the categories yet:

| Line | Keyable | Folklore | Claims |
|---|---|---|---|
| Indexes & Query Plans | 16 | 3 | `-01` to `-09`, `-55` to `-58`, `-69`; folklore `-74`, `-75`, `-76` |
| Queries & SQL | 11 | 1 | `-10` to `-17`, `-52`, `-53`, `-54`; folklore `-79` |
| Transactions & Concurrency Control | 9 | 2 | `-18` to `-26`; folklore `-80`, `-82` |
| Schema Change & Migrations | 13 | 1 | `-27`, `-28`, `-30` to `-34`, `-59` to `-63`; folklore `-83` |
| Storage & Durability | 13 | 4 | `-35` to `-41`, `-64` to `-68`, `-70` to `-73`; folklore `-81`, `-84`, `-85`, `-86` |
| Schema Design & Constraints | 9 | 3 | `-29`, `-42` to `-45`, `-47` to `-51`; folklore `-77`, `-78`, `-87` |

`-46` is contested and counts toward no line. The two thinnest lines are
Transactions & Concurrency Control and Schema Design & Constraints at nine,
then Queries & SQL at eleven. Nothing merges: no two lines share a subject, and
the widest line is under twice the thinnest. **Storage & Durability holds
benchmarking and capacity claims (`-67` to `-73`) beside crash consistency**,
which is the widest single line. If a later pass takes it past twice its
neighbours, the split is Storage & Durability from Capacity & Workload, and
the epic records it then.

**The transactions kill condition does not fire.** Nine keyable claims cite
nothing in the system design ledger, and the unqueried subjects (deadlock
frequency in production, lock-wait timeout practice, what a long transaction
costs an OLTP workload) are on this side of the seam.

**What the folklore pass found.** Querying the disconnect directly returned
almost nothing: the belief-and-correction pairs came from the L1 sources
re-read, and from the index and benchmarking queries. Fourteen rows against a
target of twelve, at least one in every line, and Queries & SQL, Transactions
and Migrations hold one or two each. QUIZ-273 must find a second row for
Queries & SQL and Migrations, and the candidates are: that pagination by
OFFSET is free, that a prepared statement makes injection impossible, and that
an expand-and-contract migration is only for large tables.

**What no claim can reach.** The definitional questions: what a LEFT JOIN
returns, what NULL means, what GROUP BY does, what a foreign key is for, what
SELECT FOR UPDATE does. These are correct entry-tier questions and stay uncited.

**What the L3 pass must do.** Bound every keyable claim with the engine, the
version and the setting it was measured on. The in-memory concurrency results
(`-20` to `-24`) do not transfer to disk-based engines without saying so. The
crash-consistency results name file systems and engine versions that have
since changed. `-41` measures distributed stores and must say so or move to
system design. `-04`, `-32` and `-49` rest on single low-citation studies and
need their weakness named.

**What the aimed passes must find.** Transactions: deadlock frequency, lock
waits and long transactions in production OLTP. Schema Design: constraint
usage beyond foreign keys, surrogate against natural keys, and UUID keys on a
clustered index. Queries & SQL: pagination, injection prevalence, prepared
statements. Each line needs the second folklore row named above.

## Sources

1. [How Good Are Query Optimizers, Really?](https://consensus.app/papers/details/f349387828b5568eac23a71f550b439e/?utm_source=claude_desktop) (Viktor Leis et al., 2015, 873 citations, Proc. VLDB Endow., DOI: 10.14778/2850583.2850594)
2. [Query optimization through the looking glass, and what we found running the Join Order Benchmark](https://consensus.app/papers/details/bc7c711b2aa35c39a94a532274d6a42b/?utm_source=claude_desktop) (Viktor Leis et al., 2017, 186 citations, The VLDB Journal, DOI: 10.1007/s00778-017-0480-7)
3. [Still Asking: How Good Are Query Optimizers, Really?](https://consensus.app/papers/details/33053ce54ee1538aa9398e56ceac3227/?utm_source=claude_desktop) (Viktor Leis et al., 2025, 12 citations, Proc. VLDB Endow., DOI: 10.14778/3750601.3760521)
4. [Cardinality Estimation in DBMS: A Comprehensive Benchmark Evaluation](https://consensus.app/papers/details/6a012ab24f075ef5825d9c06cf6c3467/?utm_source=claude_desktop) (Yuxing Han et al., 2021, 193 citations, Proc. VLDB Endow., DOI: 10.14778/3503585.3503586)
5. [Analyzing the Impact of Cardinality Estimation on Execution Plans in Microsoft SQL Server](https://consensus.app/papers/details/d62b0642a3495590ac38fd13a03f6742/?utm_source=claude_desktop) (Kukjin Lee et al., 2023, 29 citations, Proc. VLDB Endow., DOI: 10.14778/3611479.3611494)
6. [Are We Ready For Learned Cardinality Estimation?](https://consensus.app/papers/details/ee1617b8c68351f9bdff7e3adb89846f/?utm_source=claude_desktop) (Xiaoying Wang et al., 2020, 165 citations, ArXiv, DOI: 10.14778/3461535.3461552)
7. [Analyzing Query Optimizer Performance in the Presence and Absence of Cardinality Estimates](https://consensus.app/papers/details/a5466fea328f53dfb1726810e76535b2/?utm_source=claude_desktop) (Asoke Datta et al., 2023, 3 citations, ArXiv, DOI: 10.48550/arxiv.2311.17293)
8. [Preventing Bad Plans by Bounding the Impact of Cardinality Estimation Errors](https://consensus.app/papers/details/722b4f8d62515580bfe96188e8e4b2a9/?utm_source=claude_desktop) (G. Moerkotte et al., 2009, 202 citations, Proc. VLDB Endow., DOI: 10.14778/1687627.1687738)
9. [Flow-Loss: Learning Cardinality Estimates That Matter](https://consensus.app/papers/details/88aec190383152c9b74c44fdf22c46e9/?utm_source=claude_desktop) (Parimarjan Negi et al., 2021, 113 citations, Proc. VLDB Endow., DOI: 10.14778/3476249.3476259)
10. [Robustness Metrics for Relational Query Execution Plans](https://consensus.app/papers/details/66f4e714b96d5f47a717fbecdbe77747/?utm_source=claude_desktop) (Florian Wolf et al., 2018, 22 citations, Proc. VLDB Endow., DOI: 10.14778/3236187.3236191)
11. [How not to Structure Your Database-Backed Web Applications: A Study of Performance Bugs in the Wild](https://consensus.app/papers/details/60c8bb92c8b459bba18234b0785d0c51/?utm_source=claude_desktop) (Junwen Yang et al., 2018, 72 citations, 2018 IEEE/ACM 40th International Conference on Software Engineering (ICSE), DOI: 10.1145/3180155.3180194)
12. [Understanding Database Performance Inefficiencies in Real-world Web Applications](https://consensus.app/papers/details/e7902119412f5e1694c97f43805f8f32/?utm_source=claude_desktop) (Cong Yan et al., 2017, 58 citations, Proceedings of the 2017 ACM on Conference on Information and Knowledge Management, DOI: 10.1145/3132847.3132954)
13. [An Industrial Experience Report on Performance-Aware Refactoring on a Database-Centric Web Application](https://consensus.app/papers/details/daa3b5b9f61e5769ae61ce38c01bae41/?utm_source=claude_desktop) (Z. Jiang et al., 2019, 15 citations, 2019 34th IEEE/ACM International Conference on Automated Software Engineering (ASE), DOI: 10.1109/ase.2019.00066)
14. [reformulator: Automated Refactoring of the N+1 Problem in Database-Backed Applications](https://consensus.app/papers/details/05c05083c0555579b2312b490a8b5833/?utm_source=claude_desktop) (Alexi Turcotte et al., 2022, 5 citations, Proceedings of the 37th IEEE/ACM International Conference on Automated Software Engineering, DOI: 10.1145/3551349.3556911)
15. [Detecting performance anti-patterns for applications developed using object-relational mapping](https://consensus.app/papers/details/134f6bdef7d15e2f9940c470a84e8319/?utm_source=claude_desktop) (T. Chen et al., 2014, 151 citations, Proceedings of the 36th International Conference on Software Engineering, DOI: 10.1145/2568225.2568259)
16. [Database-Access Performance Antipatterns in Database-Backed Web Applications](https://consensus.app/papers/details/9040ac72b3175022afd6d56bcf6d16e2/?utm_source=claude_desktop) (Shudi Shao et al., 2020, 17 citations, 2020 IEEE International Conference on Software Maintenance and Evolution (ICSME), DOI: 10.1109/icsme46990.2020.00016)
17. [Investigating the Effects of Object-Relational Impedance Mismatch on the Efficiency of Object-Relational Mapping Frameworks](https://consensus.app/papers/details/160fd700adcb502f85da02361c7d547e/?utm_source=claude_desktop) (Derek Colley et al., 2020, 7 citations, J. Database Manag., DOI: 10.4018/jdm.2020100101)
18. [An Empirical Study on the Characteristics of Database Access Bugs in Java Applications](https://consensus.app/papers/details/cdbb915bbbdc525f8fe71330b1d84fe6/?utm_source=claude_desktop) (Wei Liu et al., 2024, 2 citations, ACM Transactions on Software Engineering and Methodology, DOI: 10.1145/3672449)
19. [Understanding the Performance-Energy Tradeoffs of Object-Relational Mapping Frameworks](https://consensus.app/papers/details/3aaedb8b16ef59099846e2221c14aa11/?utm_source=claude_desktop) (Alexandre Bonvoisin et al., 2024, 9 citations, 2024 IEEE International Conference on Software Analysis, Evolution and Reengineering (SANER), DOI: 10.1109/saner60148.2024.00069)
20. [Feral Concurrency Control: An Empirical Investigation of Modern Application Integrity](https://consensus.app/papers/details/4dc6a5d7b2375037afafa2f12ac72fba/?utm_source=claude_desktop) (Peter Bailis et al., 2015, 86 citations, Proceedings of the 2015 ACM SIGMOD International Conference on Management of Data, DOI: 10.1145/2723372.2737784)
21. [Database Deadlock Diagnosis for Large-Scale ORM-Based Web Applications](https://consensus.app/papers/details/f0fdc4c7562a5eaf9a2eb930fe625aec/?utm_source=claude_desktop) (Zhiyuan Dong et al., 2023, 5 citations, 2023 IEEE 39th International Conference on Data Engineering (ICDE), DOI: 10.1109/icde55515.2023.00219)
22. [An Empirical Evaluation of In-Memory Multi-Version Concurrency Control](https://consensus.app/papers/details/44620a00f82c56e39da262af3512a15d/?utm_source=claude_desktop) (Yingjun Wu et al., 2017, 202 citations, Proc. VLDB Endow., DOI: 10.14778/3067421.3067427)
23. [High-Performance Concurrency Control Mechanisms for Main-Memory Databases](https://consensus.app/papers/details/1f3d1ae8ae935a1981c55520b056318d/?utm_source=claude_desktop) (P. Larson et al., 2011, 291 citations, Proc. VLDB Endow., DOI: 10.14778/2095686.2095689)
24. [Opportunities for optimism in contended main-memory multicore transactions](https://consensus.app/papers/details/6cc5fb0dcc8259e2ad48901f5a70af32/?utm_source=claude_desktop) (Yihe Huang et al., 2020, 62 citations, The VLDB Journal, DOI: 10.1007/s00778-021-00719-9)
25. [An analysis of concurrency control protocols for in-memory databases with CCBench](https://consensus.app/papers/details/529f9554c59154059493a9136e044ba8/?utm_source=claude_desktop) (Takayuki Tanabe et al., 2020, 42 citations, Proceedings of the VLDB Endowment, DOI: 10.14778/3424573.3424575)
26. [Long-lived Transactions Made Less Harmful](https://consensus.app/papers/details/1f5943e4ae9654078be90595d285799c/?utm_source=claude_desktop) (Jong-Bin Kim et al., 2020, 18 citations, Proceedings of the 2020 ACM SIGMOD International Conference on Management of Data, DOI: 10.1145/3318464.3389714)
27. [Fast Serializable Multi-Version Concurrency Control for Main-Memory Database Systems](https://consensus.app/papers/details/0ebd639ffe01579fa235a0ae58804a0d/?utm_source=claude_desktop) (Thomas Neumann et al., 2015, 247 citations, Proceedings of the 2015 ACM SIGMOD International Conference on Management of Data, DOI: 10.1145/2723372.2749436)
28. [Understanding Transaction Bugs in Database Systems](https://consensus.app/papers/details/ab4e6f15819a5eacb90575009b51c1c9/?utm_source=claude_desktop) (Ziyu Cui et al., 2024, 16 citations, 2024 IEEE/ACM 46th International Conference on Software Engineering (ICSE), DOI: 10.1145/3597503.3639207)
29. [Simple Testing Can Expose Most Critical Transaction Bugs: Understanding and Detecting Write-Specific Serializability Violations in Database Systems](https://consensus.app/papers/details/63f8c2b6b0ea54a599b7ac011e4093c0/?utm_source=claude_desktop) (Ziyu Cui et al., 2025, 6 citations, Proc. VLDB Endow., DOI: 10.14778/3742728.3742747)
30. [The performance of multiversion concurrency control algorithms](https://consensus.app/papers/details/f1fa9f353a145eb28bf5f4cfd18bcc01/?utm_source=claude_desktop) (M. Carey et al., 1986, 114 citations, ACM Transactions on Computer Systems (TOCS), DOI: 10.1145/6513.6517)
31. [An empirical analysis of the co-evolution of schema and code in database applications](https://consensus.app/papers/details/41e28df521265f198216524b399afc00/?utm_source=claude_desktop) (Dong Qiu et al., 2013, 106 citations, DOI: 10.1145/2491411.2491431)
32. [Joint Source and Schema Evolution: Insights from a Study of 195 FOSS Projects](https://consensus.app/papers/details/5f7a477a9ad2510aa1a3cfb551e2d42e/?utm_source=claude_desktop) (Panos Vassiliadis et al., 2023, 11 citations, DOI: 10.48786/edbt.2023.03)
33. [Profiles of Schema Evolution in Free Open Source Software Projects](https://consensus.app/papers/details/a49051a189f9517d95387d842eeab652/?utm_source=claude_desktop) (Panos Vassiliadis, 2021, 16 citations, 2021 IEEE 37th International Conference on Data Engineering (ICDE), DOI: 10.1109/icde51399.2021.00008)
34. [Collateral evolution of applications and databases](https://consensus.app/papers/details/7585395fb9c25dcc89c95bc4beb135b6/?utm_source=claude_desktop) (Dien-Yen Lin et al., 2009, 56 citations, DOI: 10.1145/1595808.1595817)
35. [Detecting and Preventing Program Inconsistencies under Database Schema Evolution](https://consensus.app/papers/details/96c8e6fc024f580c9241b42c7123c94b/?utm_source=claude_desktop) (L. Meurice et al., 2016, 24 citations, 2016 IEEE International Conference on Software Quality, Reliability and Security (QRS), DOI: 10.1109/qrs.2016.38)
36. [Assessing the Occurrence of Blocking Operations in Database Schema Evolution: A Case Study](https://consensus.app/papers/details/cc1224dc92495a57bdcaa54649ef398f/?utm_source=claude_desktop) (W. Lawrence et al., 2021, 0 citations, DOI: 10.5753/vem.2021.17209)
37. [Relational Database Schema Evolution: An Industrial Case Study](https://consensus.app/papers/details/bd4733c3901154d48e87a8ffc8831b49/?utm_source=claude_desktop) (J. Delplanque et al., 2018, 22 citations, 2018 IEEE International Conference on Software Maintenance and Evolution (ICSME), DOI: 10.1109/icsme.2018.00073)
38. [Schema evolution analysis for embedded databases](https://consensus.app/papers/details/f9313458860354a2b0d367465e23fc81/?utm_source=claude_desktop) (Shengfeng Wu et al., 2011, 36 citations, 2011 IEEE 27th International Conference on Data Engineering Workshops, DOI: 10.1109/icdew.2011.5767627)
39. [Can Applications Recover from fsync Failures?](https://consensus.app/papers/details/d688672f86f256b78b1d4d411d0e0114/?utm_source=claude_desktop) (Anthony Rebello et al., 2021, 18 citations, ACM Transactions on Storage (TOS), DOI: 10.1145/3450338)
40. [Torturing Databases for Fun and Profit](https://consensus.app/papers/details/c63a9f86e872559e882b5ace99a5fb97/?utm_source=claude_desktop) (Mai Zheng et al., 2014, 86 citations, DOI: 10.5555/2685048.2685083)
41. [All File Systems Are Not Created Equal: On the Complexity of Crafting Crash-Consistent Applications](https://consensus.app/papers/details/cc865cc4398b5298b4a7eb0bdf411c6b/?utm_source=claude_desktop) (Thanumalayan Sankaranarayana Pillai et al., 2014, 158 citations, DOI: 10.5555/2685048.2685082)
42. [Fawkes: Finding Data Durability Bugs in DBMSs via Recovered Data State Verification](https://consensus.app/papers/details/904e66f10b865e238a37d9b903a87ed7/?utm_source=claude_desktop) (Zhiyong Wu et al., 2025, 4 citations, Proceedings of the ACM SIGOPS 31st Symposium on Operating Systems Principles, DOI: 10.1145/3731569.3764841)
43. [When Amnesia Strikes: Understanding and Reproducing Data Loss Bugs with Fault Injection](https://consensus.app/papers/details/0e99ed0d1a8353ebb52415d2bb1d4fb9/?utm_source=claude_desktop) (Maria Ramos et al., 2024, 3 citations, Proc. VLDB Endow., DOI: 10.14778/3681954.3681980)
44. [Finding Crash-Consistency Bugs with Bounded Black-Box Crash Testing](https://consensus.app/papers/details/776ebe234f8454a5b24cd2ab60462d77/?utm_source=claude_desktop) (Jayashree Mohan et al., 2018, 98 citations, DOI: 10.5555/3291168.3291172)
45. [An empirical study on crash recovery bugs in large-scale distributed systems](https://consensus.app/papers/details/ea8fd288c1e7519d931cfaee59b4a272/?utm_source=claude_desktop) (Yu Gao et al., 2018, 67 citations, Proceedings of the 2018 26th ACM Joint Meeting on European Software Engineering Conference and Symposium on the Foundations of Software Engineering, DOI: 10.1145/3236024.3236030)
46. [Schema evolution and foreign keys: a study on usage, heartbeat of change and relationship of foreign keys to table activity](https://consensus.app/papers/details/cc138aa5ddf85a4db87670fe4e93ab5b/?utm_source=claude_desktop) (Panos Vassiliadis et al., 2019, 16 citations, Computing, DOI: 10.1007/s00607-019-00702-x)
47. [The effects of database normalization on decision support system performance](https://consensus.app/papers/details/8431d29fe5645ca99194b6e84022e6a9/?utm_source=claude_desktop) (Marin Fotache et al., 2026, 7 citations, Inf. Syst., DOI: 10.1016/j.is.2025.102636)
48. [On the effects of logical database design on database size, query complexity, query performance, and energy consumption](https://consensus.app/papers/details/38dcabb987115f01ba5793f02b023dc1/?utm_source=claude_desktop) (Toni Taipalus, 2025, 3 citations, ArXiv, DOI: 10.48550/arxiv.2501.07449)
49. [Read Fast, Write Carefully: Empirical Evidence on the Performance Trade-Offs of Denormalization in PostgreSQL under TPC-H Workloads](https://consensus.app/papers/details/8a699cf6241c5817a154f59a96051e9c/?utm_source=claude_desktop) (L. Mendonça et al., 2026, 0 citations, DOI: 10.5220/0015218200004091)
50. [Performance Study on Normalization and Denormalization in MES System Databases](https://consensus.app/papers/details/8709854d061e5e17a481a6a43bf9adab/?utm_source=claude_desktop) (Fang Zhou et al., 2024, 4 citations, 2024 International Conference on Intelligent Computing and Data Mining (ICDM), DOI: 10.1109/icdm63232.2024.10762243)
51. [SQL Schema Design: Foundations, Normal Forms, and Normalization](https://consensus.app/papers/details/89d8ae4aa2075a11a53eb45b87d92926/?utm_source=claude_desktop) (Henning Köhler et al., 2016, 61 citations, Proceedings of the 2016 International Conference on Management of Data, DOI: 10.1145/2882903.2915239)
52. [A Study on the Effect of a Table's Involvement in Foreign Keys to its Schema Evolution](https://consensus.app/papers/details/4204be922a485c7b8b86d5511b4916cc/?utm_source=claude_desktop) (K. Dimolikas et al., 2020, 8 citations, DOI: 10.1007/978-3-030-62522-1_34)
53. [An Empirical Study on the Design and Evolution of NoSQL Database Schemas](https://consensus.app/papers/details/9c090aa6e4705239805f119a038fb16f/?utm_source=claude_desktop) (Stefanie Scherzinger et al., 2020, 35 citations, ArXiv, DOI: 10.1007/978-3-030-62522-1_33)
54. [SchemaPile: A Large Collection of Relational Database Schemas](https://consensus.app/papers/details/ca686c77641f55629fee63d7eeb8f7bf/?utm_source=claude_desktop) (Till Döhmen et al., 2024, 26 citations, Proceedings of the ACM on Management of Data, DOI: 10.1145/3654975)
55. [INTELLIGENT ANALYSIS OF PERFORMANCE RESULTS BASED ON OBJECT-RELATIONAL MAPPING STRATEGIES AND FOREIGN KEY CONSTRAINTS IN SQL DATABASES](https://consensus.app/papers/details/b0df89a8b6b75f65b47bc7d1cedeaae4/?utm_source=claude_desktop) (Oleksandra Rybak et al., 2026, 0 citations, Electronics and Information Technologies, DOI: 10.30970/eli.33.8)
56. [On the Prevalence, Impact, and Evolution of SQL Code Smells in Data-Intensive Systems](https://consensus.app/papers/details/8bf189b2b1d258669071a5de951379cf/?utm_source=claude_desktop) (B. Muse et al., 2020, 52 citations, 2020 IEEE/ACM 17th International Conference on Mining Software Repositories (MSR), DOI: 10.1145/3379597.3387467)
57. [Smelly Relations: Measuring and Understanding Database Schema Quality](https://consensus.app/papers/details/c3aa95c40ec45f23a104f171db23a11f/?utm_source=claude_desktop) (Tushar Sharma et al., 2017, 33 citations, 2018 IEEE/ACM 40th International Conference on Software Engineering: Software Engineering in Practice Track (ICSE-SEIP), DOI: 10.1145/3183519.3183529)
58. [Studying the characteristics of SQL-related development tasks: An empirical study](https://consensus.app/papers/details/45725edd5daf518cb99bd01576891b9f/?utm_source=claude_desktop) (D. A. D. Costa et al., 2023, 2 citations, Empirical Software Engineering, DOI: 10.1007/s10664-023-10295-x)
59. [SQLCheck: Automated Detection and Diagnosis of SQL Anti-Patterns](https://consensus.app/papers/details/56c687cdb3245d60ac8060590b4f9b3c/?utm_source=claude_desktop) (Visweswara Sai Prashanth Dintyala et al., 2020, 27 citations, Proceedings of the 2020 ACM SIGMOD International Conference on Management of Data, DOI: 10.1145/3318464.3389754)
60. [Automatic Indexing in Oracle](https://consensus.app/papers/details/4dd1e9ed80cd537fb354eeff2440a2e4/?utm_source=claude_desktop) (Sunil Chakkappen et al., 2025, 4 citations, Proc. VLDB Endow., DOI: 10.14778/3750601.3750616)
61. [Magic mirror in my hand, which is the best in the land?](https://consensus.app/papers/details/9b89e5945e67561fa4d43e9137eee049/?utm_source=claude_desktop) (Jan Kossmann et al., 2020, 100 citations, Proceedings of the VLDB Endowment, DOI: 10.14778/3407790.3407832)
62. [AutoIndex: An Incremental Index Management System for Dynamic Workloads](https://consensus.app/papers/details/3268b1b686de55abb6012cb1944e3ab7/?utm_source=claude_desktop) (Xuanhe Zhou et al., 2022, 42 citations, 2022 IEEE 38th International Conference on Data Engineering (ICDE), DOI: 10.1109/icde53745.2022.00210)
63. [Two Birds, One Stone: A Fast, yet Lightweight, Indexing Scheme for Modern Database Systems](https://consensus.app/papers/details/b59b074239b158258a8cc5dbdcd6ea59/?utm_source=claude_desktop) (Jia Yu et al., 2016, 32 citations, Proc. VLDB Endow., DOI: 10.14778/3025111.3025120)
64. [Updatable Learned Indexes Meet Disk-Resident DBMS - From Evaluations to Design Choices](https://consensus.app/papers/details/b56531121aec5c5d977dca60d1b5c96f/?utm_source=claude_desktop) (Hai Lan et al., 2023, 48 citations, Proceedings of the ACM on Management of Data, DOI: 10.1145/3589284)
65. [Zero-Downtime SQL Database Schema Evolution for Continuous Deployment](https://consensus.app/papers/details/7507d48ed2b456b3b9a213c3a925a3e3/?utm_source=claude_desktop) (M. D. Jong et al., 2017, 23 citations, 2017 IEEE/ACM 39th International Conference on Software Engineering: Software Engineering in Practice Track (ICSE-SEIP), DOI: 10.1109/icse-seip.2017.5)
66. [Online, Asynchronous Schema Change in F1](https://consensus.app/papers/details/50f8df5fb7965381ae918bc805c59b90/?utm_source=claude_desktop) (I. Rae et al., 2013, 45 citations, Proc. VLDB Endow., DOI: 10.14778/2536222.2536230)
67. [BullFrog: Online Schema Evolution via Lazy Evaluation](https://consensus.app/papers/details/11d8d035edd65a3fabddcf76ec9fc284/?utm_source=claude_desktop) (Souvik Bhattacherjee et al., 2021, 15 citations, Proceedings of the 2021 International Conference on Management of Data, DOI: 10.1145/3448016.3452842)
68. [MD-MVCC: Multi-version Concurrency Control for Schema Changes in Azure SQL Database](https://consensus.app/papers/details/f41a395e1f4c5694842ec84ecd26c813/?utm_source=claude_desktop) (Panagiotis Antonopoulos et al., 2025, 2 citations, Proc. VLDB Endow., DOI: 10.14778/3750601.3750605)
69. [Automating the database schema evolution process](https://consensus.app/papers/details/9ee745b919db5de197c796c16849f6fc/?utm_source=claude_desktop) (C. Curino et al., 2013, 136 citations, The VLDB Journal, DOI: 10.1007/s00778-012-0302-x)
70. [Graceful database schema evolution: the PRISM workbench](https://consensus.app/papers/details/6315b72fad615acc88849e95f73c716a/?utm_source=claude_desktop) (C. Curino et al., 2008, 226 citations, Proc. VLDB Endow., DOI: 10.14778/1453856.1453939)
71. [Closing the B-tree vs. LSM-tree Write Amplification Gap on Modern Storage Hardware with Built-in Transparent Compression](https://consensus.app/papers/details/ccacf552425c59b8965bc2e3af27c28d/?utm_source=claude_desktop) (Yifan Qiao et al., 2021, 22 citations, ArXiv, DOI: 10.48550/arxiv.2107.13987)
72. [Constructing and Analyzing the LSM Compaction Design Space](https://consensus.app/papers/details/fe01e75e48205586aa93ab490183b9c1/?utm_source=claude_desktop) (Subhadeep Sarkar et al., 2021, 83 citations, Proc. VLDB Endow., DOI: 10.14778/3476249.3476274)
73. [On Performance Stability in LSM-based Storage Systems](https://consensus.app/papers/details/4bf9ebd4b5c15fca9e68bcd3d42051ff/?utm_source=claude_desktop) (Chen Luo et al., 2019, 56 citations, ArXiv, DOI: 10.14778/3372716.3372719)
74. [Bf-Tree: A Modern Read-Write-Optimized Concurrent Larger-Than-Memory Range Index](https://consensus.app/papers/details/f689c4cd725d508e8f1d8cef658a9e2d/?utm_source=claude_desktop) (Xiangpeng Hao et al., 2024, 16 citations, Proc. VLDB Endow., DOI: 10.14778/3681954.3682012)
75. [Fair Benchmarking Considered Difficult: Common Pitfalls In Database Performance Testing](https://consensus.app/papers/details/4f1b6f16566159a7b7eaa1580de7b117/?utm_source=claude_desktop) (Mark Raasveldt et al., 2018, 30 citations, Proceedings of the Workshop on Testing Database Systems, DOI: 10.1145/3209950.3209955)
76. [Database management system performance comparisons: A systematic literature review](https://consensus.app/papers/details/e51f6332554759e38eb95104dc114ec5/?utm_source=claude_desktop) (Toni Taipalus, 2023, 52 citations, J. Syst. Softw., DOI: 10.1016/j.jss.2023.111872)
77. [A Study of Database Performance Sensitivity to Experiment Settings](https://consensus.app/papers/details/0fbfc4d8a55e50a0aa402dea4438a052/?utm_source=claude_desktop) (Yang Wang et al., 2022, 15 citations, Proc. VLDB Endow., DOI: 10.14778/3523210.3523221)
78. [When Database Meets New Storage Devices: Understanding and Exposing Performance Mismatches via Configurations](https://consensus.app/papers/details/4e6ffcf1a9c35b9f9f5626f331ce066f/?utm_source=claude_desktop) (Haochen He et al., 2023, 17 citations, Proc. VLDB Endow., DOI: 10.14778/3587136.3587145)
79. [Identifying the Root Causes of DBMS Suboptimality](https://consensus.app/papers/details/d81d280aa8e05d9099a774fb815fc973/?utm_source=claude_desktop) (Sabah Currim et al., 2024, 2 citations, ACM Transactions on Database Systems, DOI: 10.1145/3636425)
80. [Have query optimizers hit the wall?](https://consensus.app/papers/details/90931134987558ca8a3c7006970306f5/?utm_source=claude_desktop) (R. Snodgrass et al., 2021, 6 citations, The VLDB Journal, DOI: 10.1007/s00778-021-00689-y)
81. [Tell-Tale Tail Latencies: Pitfalls and Perils in Database Benchmarking](https://consensus.app/papers/details/fcc74cc38d5152679065bdf98678380c/?utm_source=claude_desktop) (Michael Fruth et al., 2021, 5 citations, ArXiv, DOI: 10.1007/978-3-030-94437-7_8)
82. [Optimizing N-Tier Application Scalability in the Cloud](https://consensus.app/papers/details/8edfb74b3d7f5c3e893b2822e2b796cf/?utm_source=claude_desktop) (Qingyang Wang et al., 2019, 10 citations, ACM Transactions on Modeling and Performance Evaluation of Computing Systems (TOMPECS), DOI: 10.1145/3326120)
83. [Optimizing utilization of resource pools in web application servers](https://consensus.app/papers/details/cd56caefca555678beb36bf23d8a2479/?utm_source=claude_desktop) (Alexander Totok et al., 2010, 4 citations, Concurrency and Computation: Practice and Experience, DOI: 10.1002/cpe.1572)
84. [Database Connection Pool in Microservice Architecture](https://consensus.app/papers/details/47e0d788e35e5f638b93caa594c725db/?utm_source=claude_desktop) (Nur Ayuni Nor Sobri et al., 2022, 1 citations, Journal of Electrical & Electronic Systems Research, DOI: 10.24191/jeesr.v20i1.004)
85. [Evaluation of connection pool PgBouncer efficiency for optimizing relational database computing resources](https://consensus.app/papers/details/af1fc17522df57eb98bf01667b1edeb7/?utm_source=claude_desktop) (A. S. Boronnikov et al., 2024, 1 citations, Russian Technological Journal, DOI: 10.32362/2500-316x-2024-12-3-7-24)
86. [iBTune: Individualized Buffer Tuning for Large-scale Cloud Databases](https://consensus.app/papers/details/81437a90fbef5cdd9a06b9982ee9592b/?utm_source=claude_desktop) (Jian Tan et al., 2019, 95 citations, Proc. VLDB Endow., DOI: 10.14778/3339490.3339503)
87. [Online Schema Evolution is (almost) Free for Snapshot Databases](https://consensus.app/papers/details/35960972b32754d59da99762ae0f2a39/?utm_source=claude_desktop) (Tianxun Hu et al., 2022, 7 citations, ArXiv, DOI: 10.48550/arxiv.2210.03958)
