# System Design — Practice Evidence

- **Area:** `system_design`
- **Banks:** `domain/src/system_design_questions/{architect,staff,principal,distinguished}.ts`
- **Maturity:** L1
- **Passes:** 1
- **Last researched:** 2026-08-30

Opened by QUIZ-094, taking up the deferral that
`evidence-based-practice-questions` recorded for this area. All four tiers are in
scope, on the same reasoning `security` and `software_testing` use: every
candidate starts at the entry tier and most never leave it.

**L1 is a landscape pass.** Claims are enumerated and sourced, not graded. The L2
pass queries each claim individually and assigns its grade. Nothing here may key
an answer yet.

**The boundary that bounds this ledger.** Most of the system design bank is
definitional: what a load balancer is, what sharding is, what a reverse proxy
does. None of that is an empirical claim and none of it belongs here. What does
have literature, and a surprising amount of it, is **what happens when teams
adopt these designs**: whether microservices deliver the performance they are
adopted for, what strong consistency actually costs, and how architectural
coupling shows up in maintenance bills. Those are the claims a confident
architect can be wrong about.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| system_design-01 | On a single machine, a monolith outperforms an equivalent microservice-based implementation of the same application | | — | [2] | — |
| system_design-02 | Vertical scaling is more cost-effective than horizontal scaling for applications that do not have very large concurrent user counts | | — | [2] | — |
| system_design-03 | Scaling out beyond a certain number of instances degrades application performance rather than improving it | | — | [2] | — |
| system_design-04 | The benefits smaller organisations expect from microservice migration, extrapolated from large-platform case studies, are not supported by the evidence for systems that can still be scaled vertically | | — | [2] | — |
| system_design-05 | Maintainability and scalability are consistently ranked by practitioners as the dominant motivations for migrating to microservices, ahead of performance | | — | [3] | — |
| system_design-06 | Scalability and maintainability drive migration to microservices, yet few studies actually assess whether the migration delivered either | | — | [1] | — |
| system_design-07 | The hardest parts of a microservice migration in practice are inter-service communication and database decomposition, not identifying the service boundaries | | — | [1][7] | — |
| system_design-08 | Migration effort and performance cost are already significant at the intermediate step of a modular monolith, before any move to separate services | | — | [5] | — |
| system_design-09 | A microservice architecture outperforms a monolith once the workload is replicated and scaled out, and is more efficient in memory and CPU use at that point | | — | [4] | — |
| system_design-10 | A replicated microservice deployment reaches a performance ceiling unless the API gateway is replicated too, at which point it becomes the bottleneck | | — | [4] | — |
| system_design-11 | Microservice deployments consume more CPU and more energy than the equivalent monolith when services are not replicated | | — | [4] | — |
| system_design-12 | Monolith decomposition into microservices remains immature as a practice: standardised metrics, datasets and baselines have not been established, and tool support is thin | | — | [6][9] | — |
| system_design-13 | A microservice migration is a long-running organisational change rather than a technical one, and a large share of the work is building supporting infrastructure and changing how software is developed | | — | [8] | — |
| system_design-14 | Strong consistency in a replicated store costs roughly 10 to 25 percent of throughput compared with eventual consistency in single-region deployments | | — | [31][32] | — |
| system_design-15 | Strong consistency costs far more than that under specific workloads, with reported throughput reductions up to 95 percent and execution times over 20 times slower | | — | [34] | — |
| system_design-16 | Geographic distribution, not the consistency setting alone, is what makes strong consistency expensive: the same cluster spread across regions showed read and write latency increases of several hundred percent | | — | [33] | — |
| system_design-17 | The consistency and latency trade-off applies even when no network partition is occurring, which is the part of the design space the CAP theorem does not describe | | — | [36][37] | — |
| system_design-18 | Coordinating read and write consistency settings together can minimise latency while still guaranteeing strong consistency, so the cost is a function of configuration rather than a fixed price | | — | [32] | — |
| system_design-19 | Which database product is chosen changes throughput by an order of magnitude for the same workload, and the highest-throughput product is not the lowest-latency one | | — | [31] | — |
| system_design-20 | Consistency requirements are per-operation rather than per-system in practice, and production applications use several levels within one deployment | | — | [38] | — |
| system_design-21 | Tightly coupled components cost significantly more to maintain than loosely coupled ones, and a small number of components generate a large proportion of total maintenance cost | | — | [18] | — |
| system_design-22 | The maintenance benefit available from refactoring depends on the shape of the existing architecture, and differs sharply between hierarchical and core-periphery designs | | — | [18] | — |
| system_design-23 | Higher architectural complexity is associated with more of a team's effort going to bug fixing rather than to adding features | | — | [19] | — |
| system_design-24 | Developer sentiment about being hindered by complexity aligns with measured architectural complexity, so the intuition is real but need not be relied on alone | | — | [19] | — |
| system_design-25 | A small share of a project's files, when architecturally connected through design flaws, accounts for a large share of its maintenance effort | | — | [20][21] | — |
| system_design-26 | Most architectural debts accrue interest at a stable linear rate, while a minority accrue at an exponential rate and are the ones worth prioritising | | — | [21] | — |
| system_design-27 | Architectural technical debt accumulates constantly and unavoidably, and refactoring is typically triggered reactively by a delivery crisis rather than planned | | — | [22] | — |
| system_design-28 | Architectural debt is much harder to detect and far more expensive to remediate than code-level debt, because it propagates through architectural dependencies | | — | [23][29] | — |
| system_design-29 | Microservice architectures are promised loose coupling and are nonetheless notably vulnerable to technical debt, cycling rapidly through accumulation and repayment | | — | [26] | — |
| system_design-30 | Shared databases and poor API design are the architectural debts practitioners most often report in microservice systems, and both create coupling between teams | | — | [25] | — |
| system_design-31 | Misalignment between architectural structure and organisational structure worsens technical debt accumulation in microservice systems | | — | [26] | — |
| system_design-32 | Technical debt measurably reduces the reliability of enterprise systems over a multi-year lifecycle | | — | [27] | — |
| system_design-33 | Modular maintenance is markedly more effective than architectural maintenance at reducing failures caused by local errors, while increasing failures arising from the underlying platform | | — | [27] | — |
| system_design-34 | Files carrying architectural smells co-change more frequently than clean files, and the effect strengthens as the files grow larger | | — | [28] | — |
| system_design-35 | Repaying architectural debt improves quality in the short term while increasing dependency centralisation, so the architecture can become more complex after the repayment | | — | [29] | — |
| system_design-36 | Rapid evolution, frequent change, and lack of developer awareness are the most commonly reported causes of architectural degradation in open-source systems | | — | [11] | — |
| system_design-37 | Architecture evaluation is among the more mature sub-areas of software architecture research, while most empirical work in the field is case-study based rather than experimental | | — | [13][17] | — |
| system_design-38 | Domain-Driven Design is reported to improve systems and is widely applied to microservice decomposition, but a substantial share of the studies reporting this lack empirical evaluation | | — | [12] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-30 | L1 | 4 | 38 claims, ungraded |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `microservices migration outcomes empirical study monolith`
- `software architecture practices outcomes systematic literature review`
- `architectural technical debt coupling maintenance empirical study`
- `distributed database consistency model performance trade-off empirical evaluation`

## Open gaps

**The L2 pass grades all 38 claims**, one query per claim phrased as the claim.
Nothing may key a question until then.

**Watch for tension inside the microservices cluster at L2.** Claims 01 and 09
look contradictory and are not: a monolith wins on one machine, and the
microservice version wins once both are replicated and scaled out. If the L2 pass
cannot state that boundary crisply, both should be graded `contested` rather than
keyed, because a question built on either half alone would teach the wrong thing.

Four subjects the bank tests that this pass did not reach:

- **Caching strategy.** The bank asks about write-through against write-behind
  and about distributed invalidation. Whether either has measured outcomes is
  unknown; expect much of it to be settled engineering rather than findings.
- **Message delivery semantics.** At-least-once against exactly-once, and
  back-pressure. Likely to be mathematics and protocol design rather than
  empirical practice, in which case it stays out.
- **Consensus algorithms.** Paxos against Raft. The comparison that has
  literature is *comprehensibility* rather than correctness, which is a
  human-factors claim and gradable; the correctness half is proof, and is not.
- **Resilience patterns.** Circuit breakers, bulkheads and retry behaviour. No
  query has touched whether their adoption changes measured incident outcomes.

**The definitional remainder stays out.** Roughly two thirds of this bank asks
what a thing is: CDNs, reverse proxies, sharding, normalisation, CQRS, event
sourcing, vector clocks. Those are correct questions to ask a candidate and they
will never key a claim. Expect this ledger to reach a minority of the bank, and
treat that as the designed outcome rather than a coverage failure.

## Sources

1. [Migration of monolithic systems to microservices: A systematic mapping study](https://consensus.app/papers/details/16768cd06c615fb8a2bd0b8a166a091a/?utm_source=claude_desktop) (Ana C. Martínez Saucedo et al., 2024, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2024.107590)
2. [Monolithic vs. Microservice Architecture: A Performance and Scalability Evaluation](https://consensus.app/papers/details/0ee46fad63a552bbb75d588b3b25938b/?utm_source=claude_desktop) (G. Blinowski et al., 2022, IEEE Access, DOI: 10.1109/access.2022.3152803)
3. [Processes, Motivations, and Issues for Migrating to Microservices Architectures: An Empirical Investigation](https://consensus.app/papers/details/09ffec8f82ed5affa4c552e677e84374/?utm_source=claude_desktop) (D. Taibi et al., 2017, IEEE Cloud Computing, DOI: 10.1109/mcc.2017.4250931)
4. [Is it Worth Migrating a Monolith to Microservices? An Experience Report on Performance, Availability and Energy Usage](https://consensus.app/papers/details/8f232e5c89b45f0ca3e0ba4bfbbd30dd/?utm_source=claude_desktop) (Vincent Berry et al., 2024, ICWS, DOI: 10.1109/icws62655.2024.00112)
5. [Stepwise Migration of a Monolith to a Microservices Architecture: Performance and Migration Effort Evaluation](https://consensus.app/papers/details/ad7335f16c1559b792c5a9486071d303/?utm_source=claude_desktop) (Diogo Faustino et al., 2022, Perform. Evaluation, DOI: 10.1016/j.peva.2024.102411)
6. [Decomposition of Monolith Applications Into Microservices Architectures: A Systematic Review](https://consensus.app/papers/details/410066e0a3265e6a97b3945d724b2894/?utm_source=claude_desktop) (Yalemisew M. Abgaz et al., 2023, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2023.3287297)
7. [Challenges and Solution Directions of Microservice Architectures: A Systematic Literature Review](https://consensus.app/papers/details/57c7e74b390b552caa41f88c78d58902/?utm_source=claude_desktop) (M. Söylemez et al., 2022, Applied Sciences, DOI: 10.3390/app12115507)
8. [An empirical study of the systemic and technical migration towards microservices](https://consensus.app/papers/details/5ef048dcd8865c05bdc30ffc0dfaad4f/?utm_source=claude_desktop) (Hamdy Michael Ayas et al., 2023, Empirical Software Engineering, DOI: 10.1007/s10664-023-10308-9)
9. [A Survey on Microservices Architecture: Principles, Patterns and Migration Challenges](https://consensus.app/papers/details/fb2ce3446d075152aa64f1d987e4c0c9/?utm_source=claude_desktop) (Victor Velepucha et al., 2023, IEEE Access, DOI: 10.1109/access.2023.3305687)
10. [Assessing the Impact of Migration from SOA to Microservices Architecture](https://consensus.app/papers/details/21c28bcc800e5c8ca3f8ccc66f676859/?utm_source=claude_desktop) (V. Raj et al., 2023, SN Computer Science, DOI: 10.1007/s42979-023-01971-2)
11. [Software Architecture Degradation in Open Source Software: A Systematic Literature Review](https://consensus.app/papers/details/c7ee0fd4546d5a239f7d8d28ef21c535/?utm_source=claude_desktop) (Ahmed Baabad et al., 2020, IEEE Access, DOI: 10.1109/access.2020.3024671)
12. [Domain-Driven Design in Software Development: A Systematic Literature Review on Implementation, Challenges, and Effectiveness](https://consensus.app/papers/details/cc6ff356d6ef50e8b4470e97b5e8f481/?utm_source=claude_desktop) (Ozan Özkan et al., 2023, J. Syst. Softw., DOI: 10.48550/arxiv.2310.01905)
13. [Evidence in software architecture, a systematic literature review](https://consensus.app/papers/details/a750fb7c12f2568baedf48dde699a68c/?utm_source=claude_desktop) (Nadia Qureshi et al., 2013, DOI: 10.1145/2460999.2461014)
14. [Designing Software Architecture to Support Continuous Delivery and DevOps: A Systematic Literature Review](https://consensus.app/papers/details/dbee1894d59251358044d41d8f21738c/?utm_source=claude_desktop) (Robin Bolscher et al., 2019, DOI: 10.5220/0007837000270039)
15. [Capturing Software Architecture Knowledge for Pattern-Driven Design](https://consensus.app/papers/details/188c17828f0d5edcbd65bc7f4e9958d3/?utm_source=claude_desktop) (Siamak Farshidi et al., 2020, J. Syst. Softw., DOI: 10.1016/j.jss.2020.110714)
16. [Software architecture knowledge management approaches and their support for knowledge management activities: A systematic literature review](https://consensus.app/papers/details/075d83b6fdce5fd188be9dad6852be96/?utm_source=claude_desktop) (R. Weinreich et al., 2016, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2016.09.007)
17. [Applying empirical software engineering to software architecture: challenges and lessons learned](https://consensus.app/papers/details/cdf2aa383e295baeb47e8a643dc0e998/?utm_source=claude_desktop) (D. Falessi et al., 2010, Empirical Software Engineering, DOI: 10.1007/s10664-009-9121-0)
18. [Technical debt and system architecture: The impact of coupling on defect-related activity](https://consensus.app/papers/details/3d768c420a615e4d839da568d32dc8a8/?utm_source=claude_desktop) (Alan MacCormack et al., 2016, J. Syst. Softw., DOI: 10.1016/j.jss.2016.06.007)
19. [Understanding Architectural Complexity, Maintenance Burden, and Developer Sentiment: A Large-Scale Study](https://consensus.app/papers/details/7febbc4a6589571eb48e01f097efb5d5/?utm_source=claude_desktop) (Yuanfang Cai et al., 2025, ICSE, DOI: 10.1109/icse55347.2025.00168)
20. [Identifying and Quantifying Architectural Debt](https://consensus.app/papers/details/ca477bc13fbe5720954093d7eda2866e/?utm_source=claude_desktop) (Lu Xiao et al., 2016, ICSE, DOI: 10.1145/2884781.2884822)
21. [Detecting the Locations and Predicting the Maintenance Costs of Compound Architectural Debts](https://consensus.app/papers/details/7a20b7e5f0cd507191f1f2aeac2dd2c1/?utm_source=claude_desktop) (Lu Xiao et al., 2021, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2021.3102221)
22. [Investigating Architectural Technical Debt accumulation and refactoring over time: A multiple-case study](https://consensus.app/papers/details/6d95b4440b2556dd9999c009fb0bb636/?utm_source=claude_desktop) (A. Martini et al., 2015, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2015.07.005)
23. [Building and evaluating a theory of architectural technical debt in software-intensive systems](https://consensus.app/papers/details/098157b338fc5530acd4925e63e979a7/?utm_source=claude_desktop) (Roberto Verdecchia et al., 2021, J. Syst. Softw., DOI: 10.1016/j.jss.2021.110925)
24. [Managing architectural technical debt: A unified model and systematic literature review](https://consensus.app/papers/details/10f26fc6e8cb5cf79d4fec412549dc09/?utm_source=claude_desktop) (Terese Besker et al., 2017, J. Syst. Softw., DOI: 10.1016/j.jss.2017.09.025)
25. [Identifying architectural technical debt, principal, and interest in microservices: A multiple-case study](https://consensus.app/papers/details/b7eb7a883e3159f3af04bcb2f9585510/?utm_source=claude_desktop) (S. S. D. Toledo et al., 2021, J. Syst. Softw., DOI: 10.1016/j.jss.2021.110968)
26. [The Technical Debt Gamble: A Case Study on Technical Debt in a Large-Scale Industrial Microservice Architecture](https://consensus.app/papers/details/83ee158d57da5066ab931169f3835b74/?utm_source=claude_desktop) (Klara Borowa et al., 2025, J. Syst. Softw., DOI: 10.48550/arxiv.2506.16214)
27. [Technical Debt and the Reliability of Enterprise Software Systems: A Competing Risks Analysis](https://consensus.app/papers/details/9992e03904d95e9882e13efc63d5f7af/?utm_source=claude_desktop) (Narayan Ramasubbu et al., 2016, Manag. Sci., DOI: 10.2139/ssrn.2523483)
28. [An empirical study on architectural smells through a pipeline for continuous technical debt assessment](https://consensus.app/papers/details/5663cc896b355152b2268ca58f503e08/?utm_source=claude_desktop) (Matteo Bochicchio et al., 2025, Inf. Softw. Technol., DOI: 10.1016/j.infsof.2025.107783)
29. [Tracing the Lifecycle of Architecture Technical Debt in Software Systems: A Dependency Approach](https://consensus.app/papers/details/3d3be3cd3504559abce6379266372ff1/?utm_source=claude_desktop) (E. Sutoyo et al., 2025, ICSA, DOI: 10.1109/icsa65012.2025.00028)
30. [A Longitudinal Study of Identifying and Paying Down Architecture Debt](https://consensus.app/papers/details/f15448719fb354c6a705c3f41580f3c0/?utm_source=claude_desktop) (Maleknaz Nayebi et al., 2018, ICSE-SEIP, DOI: 10.1109/icse-seip.2019.00026)
31. [Performance Evaluation of NoSQL Databases: A Case Study](https://consensus.app/papers/details/914ebf6e7d0a52db9b936fe94c43ef92/?utm_source=claude_desktop) (John Klein et al., 2015, Workshop on Performance Analysis of Big Data Systems, DOI: 10.1145/2694730.2694731)
32. [Interplaying Cassandra NoSQL Consistency and Performance: A Benchmarking Approach](https://consensus.app/papers/details/efbb073bfbab58ae8f88180e007b6606/?utm_source=claude_desktop) (A. Gorbenko et al., 2020, DOI: 10.1007/978-3-030-58462-7_14)
33. [Performance evaluation of various deployment scenarios of the 3-replicated Cassandra NoSQL cluster on AWS](https://consensus.app/papers/details/b376ec2db6195d7f9096ab5b769cef7f/?utm_source=claude_desktop) (A. Gorbenko et al., 2021, RADIOELECTRONIC AND COMPUTER SYSTEMS, DOI: 10.32620/reks.2021.4.13)
34. [Benchmarking Consistency Levels of Cloud-Distributed NoSQL Databases Using YCSB](https://consensus.app/papers/details/206599943aa6535ca1f3c8f60e802cca/?utm_source=claude_desktop) (Saulo Ferreira et al., 2025, IEEE Access, DOI: 10.1109/access.2025.3558923)
35. [Impacts of data consistency levels in cloud-based NoSQL for data-intensive applications](https://consensus.app/papers/details/0b5142664a7159afacc5f75c1e0c8955/?utm_source=claude_desktop) (Saulo Ferreira et al., 2024, Journal of Cloud Computing, DOI: 10.1186/s13677-024-00716-7)
36. [Consistency Tradeoffs in Modern Distributed Database System Design: CAP is Only Part of the Story](https://consensus.app/papers/details/d7a9524717475bfc8eb97005f5b453cd/?utm_source=claude_desktop) (D. Abadi, 2012, Computer, DOI: 10.1109/mc.2012.33)
37. [Consistency issue and related trade-offs in distributed replicated systems and databases: a review](https://consensus.app/papers/details/edb424a495165c61b1d93209d7f4d224/?utm_source=claude_desktop) (J. Ahmed et al., 2023, Radioelectronic and Computer Systems, DOI: 10.32620/reks.2023.2.14)
38. [Tunable Consistency in MongoDB](https://consensus.app/papers/details/b66dd6662a9a5a93a6ddb6af84fe3dda/?utm_source=claude_desktop) (William Schultz et al., 2019, Proc. VLDB Endow., DOI: 10.14778/3352063.3352125)
