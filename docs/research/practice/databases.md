# Databases — Practice Evidence

- **Area:** `databases`
- **Banks:** `domain/src/databases_questions/{application_developer,backend_engineer,database_engineer,principal_data_engineer}.ts`
- **Maturity:** L1
- **Passes:** 1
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
Control, Schema Change & Migrations, Storage & Durability. The ledger decides
the count at L2, not the epic.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| databases-01 | Cardinality estimation errors are the dominant cause of poor query plans; the cost model and the plan enumeration strategy matter far less | | — | [1][2][3] | — |
| databases-02 | Every industrial cardinality estimator routinely produces large errors on join-crossing correlated predicates; table sampling solves the single-table case only | | — | [1][2] | — |
| databases-03 | Exhaustive plan enumeration improves query performance even when the cardinality estimates feeding it are wrong | | — | [1][2] | — |
| databases-04 | Without indexes, cardinality estimates have marginal impact on plan quality; with indexes, a wrong estimate picks the wrong physical operator even when the join order is right | | — | [7] | — |
| databases-05 | If estimation error is bounded by a factor q, the chosen plan costs at most q to the fourth power more than the optimal plan | | — | [8] | — |
| databases-06 | Estimation accuracy measured by q-error does not predict plan quality: an estimator with worse accuracy can produce cheaper plans and faster runtimes | | — | [4][9] | — |
| databases-07 | Learned cardinality estimators are more accurate than histograms and sampling but cannot keep up with frequent data updates, and their errors become unpredictable when correlation, skew or domain size changes | | — | [6] | — |
| databases-08 | Adaptive joins and bitmap filtering reduce the latency cost of a bad plan, so the sensitivity of plan quality to cardinality error depends on the engine's execution techniques | | — | [5] | — |
| databases-09 | Choosing the plan that is robust to estimation error, rather than the plan with the lowest estimated cost, gives up to a 3.49x speedup on real and synthetic benchmarks | | — | [10] | — |
| databases-10 | Nine ORM performance anti-patterns account for more than 200 performance issues across twelve real applications, and fixing 64 of them gave a median 2x speedup with fewer than five lines changed in most cases | | — | [11] | — |
| databases-11 | The N+1 query pattern is prevalent in ORM applications, and batching the N queries into one improves performance by up to 7.67x, with the gain growing as the database grows | | — | [14] | — |
| databases-12 | Fixing database-access inefficiencies in ORM applications reduces query time by up to 91 percent and page response time by up to 98 percent | | — | [12][15] | — |
| databases-13 | The performance impact of an ORM anti-pattern depends on the workload and the database settings, and some anti-patterns are specific to one framework or language | | — | [13] | — |
| databases-14 | The literature catalogues 24 known database-access performance anti-patterns, and applications using raw SQL interfaces exhibit ten more that ORM-focused studies missed | | — | [16] | — |
| databases-15 | Database practitioners report difficulty tuning ORM tools and distrust of their effectiveness, and ORM-generated queries measure worse than hand-written SQL on a benchmark | | — | [17] | — |
| databases-16 | Across 423 database-access bugs in seven Java applications, SQL query, schema and API bugs cover 84 percent; SQL query bugs dominate with JDBC and API bugs dominate with Hibernate | | — | [18] | — |
| databases-17 | ORM configuration changes both performance and energy consumption on a TPC-C workload, so the default configuration is not the efficient one | | — | [19] | — |
| databases-18 | Application-level (feral) invariants are 37 times more used than transactions in Rails applications; up to 87 percent of them by usage hold, and the rest can corrupt data under concurrent writes | | — | [20] | — |
| databases-19 | Removing eighteen deadlocks found in two ORM-based e-commerce applications improved throughput by up to 39.5x | | — | [21] | — |
| databases-20 | In a multi-core in-memory setting, MVCC synchronisation overhead can outweigh the benefit of multi-versioning, and version storage, garbage collection and index management each become the bottleneck under different workloads | | — | [22] | — |
| databases-21 | Single-version locking performs well when transactions are short and contention is low, and degrades under hotspots and long-running transactions where multi-version schemes do not | | — | [23] | — |
| databases-22 | Implementation choices unrelated to the concurrency control protocol explain much of the reported performance difference between optimistic and multi-version control | | — | [24] | — |
| databases-23 | One long-running transaction stops multi-version garbage collection from reclaiming old versions, and the latest MySQL and PostgreSQL are still vulnerable to it | | — | [25][26] | — |
| databases-24 | Serializable execution on a multi-version engine can cost very little over snapshot isolation | | — | [27] | — |
| databases-25 | Faulty transaction processing in production engines produces incorrect database states: 140 bugs across six engines, and a serial-schedule oracle found 22 new violations in their latest versions | | — | [28][29] | — |
| databases-26 | Multi-version algorithms improve concurrency despite the extra disk reads for old versions, and the cost of maintaining versions decides whether the benefit survives | | — | [30] | — |
| databases-27 | Schemas evolve frequently through an application's life, schema changes induce significant code changes, and 80 percent of the changes fall on 20 to 30 percent of the tables while about 40 percent of tables never change | | — | [31] | — |
| databases-28 | Only a small number of 195 open-source projects evolve their schema and their code in sync; schema change comes early in a project's life and slows sharply after five years | | — | [32][33] | — |
| databases-29 | Referential integrity constraints and stored procedures are rarely used in the open-source database applications studied | | — | [31] | — |
| databases-30 | Evolving an application separately from its database or its storage format causes data loss, program failure or degraded performance | | — | [34] | — |
| databases-31 | Queries built at runtime through string concatenation or an ORM make adapting the program to a schema change harder, and the inconsistencies that result cause program failures | | — | [35] | — |
| databases-32 | Blocking schema-change operations were very common across 1,499 changes over six years in one industrial system, and not all of them caused observable downtime | | — | [36] | — |
| databases-33 | A database architect evolving a production schema faces impact analysis, replication of the change to other instances, and testing as unsolved problems | | — | [37] | — |
| databases-34 | Schema change patterns and frequency in embedded databases differ from those in enterprise databases | | — | [38] | — |
| databases-35 | No widely used storage engine handles a failed fsync sufficiently: PostgreSQL, LMDB, LevelDB, SQLite and Redis can all lose or corrupt data, because the file system marks the pages clean | | — | [39] | — |
| databases-36 | All eight widely used databases tested exhibited ACID violations under simulated power faults, and data loss was reproducibly induced in the commercial ones | | — | [40] | — |
| databases-37 | The correctness of an application's crash-consistency protocol depends on persistence properties that vary widely across six Linux file systems, and eleven widely used systems carried 60 crash vulnerabilities between them | | — | [41] | — |
| databases-38 | Durability bugs in production engines manifest as data loss, inconsistency, log corruption and unavailability, and are triggered by faults during file-system or kernel calls; a targeted tester found 48 unknown ones, eight with CVEs | | — | [42] | — |
| databases-39 | Injecting lost and torn writes reproduces known durability bugs and finds new ones in PostgreSQL, etcd, ZooKeeper, Redis and LevelDB | | — | [43] | — |
| databases-40 | Most reported file-system crash-consistency bugs reproduce with three or fewer operations on a fresh file system, and all of them follow an fsync-related call | | — | [44] | — |
| databases-41 | Crash recovery mechanisms such as write-ahead logging are themselves a source of bugs: 103 crash-recovery bugs across four distributed stores | | — | [45] | — |
| databases-42 | Foreign keys are scarce in open-source schemas, do not grow in step with tables, and were removed entirely from two projects' schemas | | — | [46] | — |
| databases-43 | In decision-support databases the extra volume from a lower normal form costs more than the reduced joins save, even for small databases, on three relational servers | | — | [47] | — |
| databases-44 | Normalising a real dataset from 1NF to 2NF cut disk size by 10 percent, raised throughput fourfold and cut energy per transaction by 74 percent; further normalisation to 4NF gained little | | — | [48] | — |
| databases-45 | Full denormalisation degraded PostgreSQL read performance by 1.95x to 2.91x on TPC-H queries, because wider rows cut page density and multiplied block reads, while composite indexes on the normalised schema matched or beat both | | — | [49] | — |
| databases-46 | Moderate denormalisation of a 3NF manufacturing-execution schema cut response time by 99 percent and raised throughput 97 percent in a load test | | — | [50] | — |
| databases-47 | Classical normalisation theory assumes no duplicates and no nulls, so it does not fit real SQL data, and some SQL schemas cannot be brought into Boyce-Codd normal form | | — | [51] | — |
| databases-48 | Tables not involved in any foreign key tend to see few or no schema updates; the tables with many foreign keys are born early and are the ones heavily updated | | — | [52] | — |
| databases-49 | Foreign key constraints have a negligible effect on raw SQL query performance, within experimental variance | | — | [55] | — |
| databases-50 | Across 221,171 real schemas on GitHub, 1.7 million tables carry about 700 thousand foreign key relationships, so most tables declare none | | — | [54] | — |
| databases-51 | Application developers building on schema-free NoSQL stores still carry an implicit schema, and its design and evolution can be extracted from their code | | — | [53] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-09-13 | L1 | 6 | 51 claims, ungraded |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `query optimizer cardinality estimation errors plan quality empirical evaluation`
- `ORM performance anti-patterns database-backed web applications empirical study`
- `database schema evolution co-evolution application code empirical study`
- `database crash consistency fsync failure durability bugs empirical study`
- `multi-version concurrency control locking contention long-running transactions performance empirical evaluation`
- `relational schema design normalization denormalization foreign key constraints empirical study`

## Open gaps

**By candidate line, after one pass:**

| Line | Claims | Route to sixteen |
|---|---|---|
| Indexes & Query Plans | 9 (`-01` to `-09`) | Deep. Index selection, covering indexes, statistics staleness and clustered-key choice are unqueried |
| Queries & SQL | 8 (`-10` to `-17`) | Deep on ORM cost. SQL anti-patterns in hand-written SQL, pagination and injection are unqueried |
| Transactions & Concurrency Control | 9 (`-18` to `-26`) | **The probe passes.** None of the nine cites a source in the system design ledger. Deadlock frequency, lock-wait timeouts and isolation-level defaults in practice are unqueried |
| Schema Change & Migrations | 8 (`-27` to `-34`) | Adequate. Online schema change tools, zero-downtime migration practice and migration-script defects are unqueried |
| Storage & Durability | 7 (`-35` to `-41`) | Deep on crash consistency. Storage engine choice (LSM against B-tree), vacuum and bloat, connection cost and workload isolation are unqueried |
| Schema Design & Constraints | 10 (`-42` to `-51`) | Adequate and **contested**: `-43`, `-44` and `-45` find normalisation wins and `-46` finds denormalisation wins. L2 must grade the boundary |

**What no claim can reach.** The definitional questions: what a LEFT JOIN
returns, what NULL means, what GROUP BY does, what a foreign key is for, what
SELECT FOR UPDATE does. These are correct entry-tier questions and stay uncited.

**What the L2 pass must do.** Grade all 51. Query the folklore: that an index is
free, that normalisation always slows reads, that SERIALIZABLE is too slow to
use, that an ORM hides the database, that foreign keys cost performance, that
fsync means durable. Query the unqueried subjects named above, one per line.
Resolve the normalisation contradiction between `-43` to `-45` and `-46` with a
boundary, not a grade.

**`-41` is borrowed.** It measures distributed stores and not single-node
engines. L3 must bound it or system design must take it.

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
