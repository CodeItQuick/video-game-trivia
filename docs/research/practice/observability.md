# Observability — Practice Evidence

- **Area:** `observability`
- **Banks:** `domain/src/observability_questions/{on_call_developer,service_owner,sre,principal_sre}.ts`
- **Maturity:** L2
- **Passes:** 2
- **Last researched:** 2026-09-08

Opened by QUIZ-194, the first ticket of E18. All four tiers are in scope, on the
same reasoning `software_testing`, `security` and `system_design` use: every
candidate starts at the entry tier and most never leave it.

**The boundary that bounds this ledger.** Part of the observability bank is
definitional: what a span is, what a histogram is, what a health check endpoint
returns. None of that is an empirical claim and none of it belongs here. What has
literature, and considerably more of it than E18 predicted, is **what teams
actually do with these signals and what it costs them**: how logging statements
are written and how often they change, what distributed tracing costs in
throughput, whether sampling preserves what it claims to preserve, and what real
published SLOs actually promise.

**E18's supply pessimism was wrong for two categories and right for one.** The
epic body predicted that structured logging and span sampling would be "mostly
vendor writing". Logging has a fifteen-year empirical literature in
*Empirical Software Engineering* and ICSE, and trace sampling has measured
results at SIGCOMM and FSE. What this pass did *not* find is a software-specific
alert-fatigue literature: the alert-fatigue evidence is clinical and security-SOC,
and any claim drawn from it has to say so.

## Claims ledger

| ID | Claim | Grade | Boundary | Sources | Questions |
|---|---|---|---|---|---|
| observability-01 | Logging is pervasive in production codebases and developers do not get log messages right on the first attempt, spending significant later effort modifying them | strong | — | [7] | — |
| observability-02 | Between 20 and 45 percent of logging statements change over their lifetime, and the median time from introduction to first change is 1 to 17 days | moderate | — | [10] | — |
| observability-03 | Log-processing tools that depend on unstable logging statements break, so tool authors must select which statements they depend on | moderate | — | [10] | — |
| observability-04 | Files containing logging statements have higher post-release defect densities than files without them, in 7 of 8 studied releases | moderate | — | [9] | — |
| observability-05 | Log-related product and process metrics correlate with post-release defects about as strongly as pre-release defect counts, and add up to 40 percent explanatory power over traditional metrics | moderate | — | [9] | — |
| observability-06 | Removing logging is not a way to improve code quality: developers log where they are concerned, so heavily logged files deserve more inspection rather than fewer logs | moderate | — | [9] | — |
| observability-07 | Logging practice is highly inconsistent in density and log level both across projects and within a single project, while the choice of what context to log is consistent to a fair degree | strong | — | [12] | — |
| observability-08 | Bug reports that contain log messages take longer to resolve than bug reports without them | contested | — | [8] | — |
| observability-09 | A higher proportion of logging-code changes are quality edits, meaning formatting, style and spelling, than are co-changes with the feature the log describes | moderate | — | [8] | — |
| observability-10 | Developers' stated intentions about what they log are frequently not realised in the source code, with code containing no log statements the same developers claimed to have inserted | moderate | — | [13] | — |
| observability-11 | Developers weigh a wide range of logging benefits and costs and balance them with ad hoc strategies rather than a stated policy | moderate | — | [14] | — |
| observability-12 | Exposing users' sensitive information is one of the costs developers name for logging | moderate | — | [14] | — |
| observability-13 | Defective logging statements stay unreported for a median of about 320 days and are then fixed in a median of about 5 days | moderate | — | [11] | — |
| observability-14 | The developer who fixes a log-related issue is often neither the author of the logging statement nor the owner of the method containing it | moderate | — | [11] | — |
| observability-15 | Duplicate logging statements are a code smell, and 83 percent of the problematic instances sit inside cloned code, 17 percent of them in micro-clones that clone detectors miss | moderate | — | [18] | — |
| observability-16 | In the Linux kernel, logging code is about 3.73 percent of source lines and appears in 72.36 percent of files, and its use declined by 9.27 percent between v4.3 and v5.3 | moderate | — | [17] | — |
| observability-17 | Logging density and log-level choice vary across subsystems with no apparent reason, which indicates developers apply different criteria rather than a shared convention | strong | — | [17] | — |
| observability-18 | Logging research concentrates on where to log and what to log, while why to log and how well the logging performs are comparatively unstudied | strong | — | [15] | — |
| observability-19 | Most logging research addresses log preprocessing and analysis rather than the act of writing log statements, and several problems practitioners actually ask about are not covered by the literature at all | strong | — | [16] | — |
| observability-20 | Where to log is predictable from the surrounding code with high accuracy, which means log placement follows regularities developers do not state | moderate | — | [19] | — |
| observability-21 | Distributed tracing imposes measurable production overhead, with reported throughput reductions of 19 to 80 percent and latency increases up to 175 percent depending on configuration and environment | moderate | — | [22] | — |
| observability-22 | The largest single source of distributed tracing overhead is serialising trace data for export, not the act of recording spans | moderate | — | [22] | — |
| observability-23 | Uniform trace sampling does not preserve observability, because traces follow a long-tail distribution and the rare traces that matter are the ones a uniform sample drops | moderate | — | [25] | — |
| observability-24 | Trace-level sampling that keeps only anomalous traces discards the normal traces needed for comparison, which span-level sampling avoids while still cutting stored volume by about 81 percent | moderate | — | [27] | — |
| observability-25 | Requiring every component to be instrumented to propagate trace context has measurably slowed the adoption of distributed tracing | moderate | — | [26] | — |
| observability-26 | Large microservice organisations converge on a tracing and analysis pipeline, and the differences between their implementations are trade-offs rather than maturity levels | moderate | — | [21] | — |
| observability-27 | Trace analysis in industry is done with visualisation and statistical metrics, while machine learning and data mining techniques are seldom used | moderate | — | [21] | — |
| observability-28 | Existing industrial microservice debugging practice measurably improves when tracing and visualisation are introduced, rather than being replaced by them | strong | — | [23] | — |
| observability-29 | Observability of a distributed system is limited by organisational factors as much as technical ones, and practitioners report needing a strategy with roles and responsibilities rather than more tooling | moderate | — | [24] | — |
| observability-30 | There is a discrepancy in how important observability is judged to be between management and developers, which practitioners name as a barrier | moderate | — | [24] | — |
| observability-31 | Published real-world SLOs rarely promise response times under 10 milliseconds at the 90th percentile or above | moderate | — | [30] | — |
| observability-32 | Existing cloud SLOs are written to defend against corner cases rather than to describe normal behaviour, which is why they are hard to define and easy to misread | moderate | — | [31] | — |
| observability-33 | Only about 10 percent of proposed cloud quality metrics have been empirically validated, and most evaluate performance efficiency rather than other qualities | strong | — | [32] | — |
| observability-34 | Research on service level agreements is dominated by academic and controlled settings rather than industrial ones, and concrete metrics for assessing quality of service in them are scarce | strong | — | [33] | — |
| observability-35 | High-level user-facing services fail less often than the low-level infrastructure services beneath them, which is attributed to fault tolerance at the higher layer | moderate | — | [34] | — |
| observability-36 | Few published cloud performance studies follow established methodological principles for reproducible measurement | strong | — | [35] | — |
| observability-37 | Clinician acceptance of a decision-support alert falls by about 30 percent for each additional alert received in the same encounter, and by about 10 percent for each five-percentage-point rise in repeated alerts | strong | — | [1] | — |
| observability-38 | Repeated alerts for the same subject, rather than time-based desensitisation, are what measurably reduce alert acceptance | moderate | — | [1] | — |
| observability-39 | Alert fatigue is not binary but a continuum, and it arises from alert design and organisational norms as much as from alert volume | strong | — | [5] | — |
| observability-40 | Alert fatigue is poorly operationalised as a measure: reviews find no consistent definition and most studies report only quantity, override rate and acceptance rate | strong | — | [6] | — |
| observability-41 | Alert fatigue is documented as a cause of missed critical signals and of analyst burnout in security operations centres | strong | — | [4] | — |
| observability-42 | Troubleshooting guides are widely used by on-call engineers and measurably reduce mitigation effort, while being commonly incomplete and unstructured | moderate | — | [3] | — |
| observability-43 | Prescriptive hours-of-work limits reduce on-call fatigue but can raise workload elsewhere, so a limit alone may not reduce overall risk | moderate | — | [2] | — |
| observability-44 | Very little research exists on fatigue-management strategies for on-call workers beyond hours limits, with training, education and protected naps the practices that have any supporting evidence | strong | — | [2] | — |
| observability-45 | Query time in a monitoring store rises with the cardinality of the data and the number of measurements, which forces teams to keep fewer metrics at lower frequency to hold access times acceptable | moderate | — | [36] | — |
| observability-46 | Delta-of-delta timestamp encoding with XOR-compressed floats cuts monitoring time-series storage by about ten times, which is what makes holding the recent window in memory affordable | strong | — | [37][38] | — |
| observability-47 | Users of monitoring systems place little weight on individual data points and much more on aggregate analysis, and recent points are worth far more than old ones for diagnosing an ongoing problem | moderate | — | [37] | — |
| observability-48 | A monitoring store can deliberately trade the loss of small amounts of data on the write path for staying available to writes and reads during failures | moderate | — | [37] | — |
| observability-49 | Application monitoring data is far more repetitive than the finance and meteorology benchmarks that compression algorithms are evaluated on, so published compression results do not transfer to it unchanged | moderate | — | [40] | — |
| observability-50 | Selecting a compressor per block from the statistical profile of that block beats any single algorithm on monitoring data, at negligible overhead | moderate | — | [40] | — |
| observability-51 | General-purpose compression would shrink time-series data effectively but imposes computational overhead that a time-series system cannot absorb at ingest rate | moderate | — | [38][39] | — |
| observability-52 | Monitoring signals can be treated as sampled time series, which means sampling theory bounds how much of a collection interval is wasted effort | moderate | — | [41] | — |
| observability-53 | Time-series databases degrade once the number of distinct metrics becomes massive, and again on queries that span many metrics at once | moderate | — | [42][44] | — |
| observability-54 | Rule queries over telemetry are expensive because of raw ingestion, repeated computation and storage together, not because of any one of the three | moderate | — | [43] | — |
| observability-55 | Failures cascade through a system into major outages, and engineers commonly do not learn the scaling limits of the systems they support until those limits are exceeded | moderate | — | [45] | — |
| observability-56 | A production incident rarely has one root cause, and labelling it with a single one is error-prone and loses the contributing factors that actually produced it | strong | — | [46][45] | — |
| observability-57 | Ad hoc root-cause taxonomies do not reflect the range of contributing factors found in production incidents | moderate | — | [46] | — |
| observability-58 | Action items proposed after a postmortem mostly aim at performance efficiency and reliability, and are scoped narrowly to the incident that produced them rather than to the class of failure | moderate | — | [47] | — |
| observability-59 | Learning from failure is informal, ad hoc and inconsistently integrated into the development lifecycle even where failure is catastrophic, and recurring failures persist where no structured process exists | moderate | — | [48] | — |
| observability-60 | Turning what was learned from a failure into an actual reliability improvement is not straightforward, and an established postmortem process does not by itself achieve it | moderate | — | [49] | — |
| observability-61 | Root-cause analysis from logs and traces is laborious and error-prone for on-call engineers, which is why it is the incident-management step most targeted for automation | moderate | — | [50] | — |
| observability-62 | High-severity incidents in a large cloud service are prolonged by gaps in the detection and mitigation process rather than by the fault alone | moderate | — | [51] | — |
| observability-63 | Real-world software misconfigurations fall into four root-cause classes: constraint violation, resource unavailability, component integration error, and misinterpretation of configuration semantics | moderate | — | [52] | — |
| observability-64 | What a postmortem records about people, as designers, operators and responders, is a substantial part of what is learned about the reliability of a system | moderate | — | [53] | — |
| observability-65 | Manual labelling of only the most severe incidents gives a skewed picture of fault patterns, and labelling at full volume reveals trends the severe-only sample misses | moderate | — | [54] | — |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-09-08 | L1 | 4 | 44 claims, ungraded; 35 sources |
| 2 | 2026-09-08 | L2 | 2 | all 44 graded; 21 claims added for the two categories pass 1 left unqueried; 19 sources |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `on-call alert fatigue incident response software engineering empirical study`
- `logging practices software developers empirical study log statements quality`
- `distributed tracing microservices observability monitoring empirical study practitioners`
- `service level objectives error budgets reliability targets cloud services empirical evaluation`
- `monitoring metrics storage cost time series cardinality telemetry data volume reduction`
- `postmortem blameless incident review root cause analysis software outages empirical study`

## Open gaps

**The ceiling is measured, and E18 keeps six categories.** QUIZ-194 owed an
estimate of the total keyable supply, because the epic folds the bank to five
categories if the supply cannot reach its gate of 84 keyable claims. Two opening
passes produced **64 keyable claims**, which is 16 `strong` and 48 `moderate`
against one `contested`. The measured rate for an opening pass is therefore
about 32 keyable claims a pass, not the 23 the epic extrapolated from
`system_design`. Twenty more claims reach the gate and thirty-two reach the aim
of 96, which is three to five further passes at E16's measured late rate of about
seven a pass. QUIZ-197, QUIZ-198 and QUIZ-199 are that many passes between them.
**The fold is not taken.** Cardinality & Cost stays a category of its own.

**E18's supply pessimism was wrong, and the epic body says so now.** The
prediction was that this area would be "mostly vendor writing". Logging has a
fifteen-year literature in *Empirical Software Engineering*, ICSE and TSE;
metrics storage has a decade of PVLDB and SIGCOMM work; and incident response has
a current, large-sample industrial literature from Microsoft and from repeated
qualitative studies. The area that turned out thin is the one the epic assumed
was strongest.

**The next pass is the mapping pass, not a research pass.** QUIZ-196 takes the
area to L4, keys the forty existing questions, and splits the uncited into
by-design and by-history. Nothing here has a `Questions` reference yet, so the
ledger currently reaches no player.

**L3 owes boundaries, and five claims need them more than the rest.**

- `-37` through `-41` are the alert-fatigue claims, and every one of them was
  measured in clinical decision support or in a security operations centre. No
  software on-call equivalent was returned by a query aimed straight at it. They
  are findings about human response to alert volume and they are not findings
  about a paging rota. A question that keys one without stating where it was
  measured asks the player to accept a transfer nobody has evidenced.
- `-08` is graded `contested` on purpose: Jiang's Apache replication found that
  bug reports containing log messages take *longer* to resolve, which contradicts
  the original C/C++ study it replicates. The boundary is the language ecosystem
  and the project sample, and a question that keys either direction as settled is
  testing the wrong thing.
- `-32` rests on a single workshop position paper rather than a measurement. It
  is graded `moderate` because nothing contradicts it, and L3 must record that
  its support is argument rather than data.
- `-04`, `-05` and `-06` are correlational. Files with logs carry more defects,
  and the direction is not established. No question may imply that logging causes
  defects, or that deleting logs would reduce them: `-06` is in the ledger
  precisely to block that reading.
- `-46` and `-47` come from one production system at one company. The ten-times
  figure is that system's, not a general constant.

**Folklore is still unharvested.** No claim here is graded `folklore`, because
both passes queried for findings rather than for the disconnect between belief
and evidence. The beliefs this subject is rich in are named in QUIZ-197: that
more dashboards mean more observability, that tracing everything is the safe
default, that an SLO is a target to hit rather than a budget to spend, and that a
postmortem names a cause in a person. `-56` already contradicts the last of
those, which is the pattern the skill describes: the folklore row and the
`moderate` row that corrects it usually arrive together.

**What the bank tests with no claim behind it** is still unknown, because the
mapping pass has not run. Expect the definitional majority that `frontend`,
`security` and `system_design` each recorded: what a span is, what a histogram
is, what a health check returns.

## Sources

1. [Effects of workload, work complexity, and repeated alerts on alert fatigue in a clinical decision support system](https://consensus.app/papers/details/67df189d6bf25136a9ebc8dfa22dba5f/) (Ancker et al., 2017, BMC Medical Informatics and Decision Making)
2. [How should we manage fatigue in on-call workers? A review of guidance materials and a systematic review of the evidence-base](https://consensus.app/papers/details/e72ae96fae395a5e91d41b32c407e9bc/) (Bumpstead et al., 2024, Sleep Medicine Reviews)
3. [AutoTSG: learning and synthesis for incident troubleshooting](https://consensus.app/papers/details/3f1255276ce65f2384ba874a24834322/) (Shetty et al., 2022, ESEC/FSE)
4. [Alert Fatigue in Security Operations Centres: Research Challenges and Opportunities](https://consensus.app/papers/details/06ddd59e15b15bc28aaab11d748c5d1c/) (Tariq et al., 2025, ACM Computing Surveys)
5. [Alarm fatigue in healthcare: a scoping review of definitions, influencing factors, and mitigation strategies](https://consensus.app/papers/details/6122c198df3c516cb974818bd01bae2b/) (Michels et al., 2025, BMC Nursing)
6. [Alert fatigue measurement in clinical decision support: a systematic review](https://consensus.app/papers/details/3dc0983f4b2854b3a978281af7800c5d/) (Ray et al., 2026, JAMIA)
7. [Characterizing logging practices in open-source software](https://consensus.app/papers/details/6978b01bbc105e15af2e801e03670c1b/) (Yuan et al., 2012, ICSE)
8. [Characterizing logging practices in Java-based open source software projects – a replication study in Apache Software Foundation](https://consensus.app/papers/details/ecbb27b352b75252901fc1a4c9cadd6e/) (Jiang, 2016, Empirical Software Engineering)
9. [Studying the relationship between logging characteristics and the code quality of platform software](https://consensus.app/papers/details/4b6795ba0739522fbd7402fb7b7be832/) (Shang et al., 2013, Empirical Software Engineering)
10. [Examining the stability of logging statements](https://consensus.app/papers/details/8db817d8f95e576a9e4010dbcc153163/) (Kabinna et al., 2016, Empirical Software Engineering)
11. [Studying and detecting log-related issues](https://consensus.app/papers/details/e9db73dccac355c18221e2acf39338ea/) (Hassani et al., 2018, Empirical Software Engineering)
12. [How Is Logging Practice Implemented in Open Source Software Projects? A Preliminary Exploration](https://consensus.app/papers/details/7d5cd50fbc4d5c378e383a3285df33d6/) (Rong et al., 2018, ASWEC)
13. [Can You Capture Information As You Intend To? A Case Study on Logging Practice in Industry](https://consensus.app/papers/details/288b3fa7d4bd5988a8c3f4786dd89d65/) (Rong et al., 2020, ICSME)
14. [A Qualitative Study of the Benefits and Costs of Logging From Developers' Perspectives](https://consensus.app/papers/details/4b383dbaca3c5fa69f4863c1b067b43e/) (Li et al., 2020, IEEE Transactions on Software Engineering)
15. [Logging Practices in Software Engineering: A Systematic Mapping Study](https://consensus.app/papers/details/49552968ef9e5839bebddbef9a4111fd/) (Gu et al., 2023, IEEE Transactions on Software Engineering)
16. [A literature review and existing challenges on software logging practices](https://consensus.app/papers/details/e772d301c1405276a2e8102de57804cd/) (Batoun et al., 2024, Empirical Software Engineering)
17. [The sense of logging in the Linux kernel](https://consensus.app/papers/details/f788071085f552c096a663a198b44566/) (Patel et al., 2022, Empirical Software Engineering)
18. [Studying Duplicate Logging Statements and Their Relationships With Code Clones](https://consensus.app/papers/details/7d8cf507a8935fd2b93ce1e02555c159/) (Li et al., 2021, IEEE Transactions on Software Engineering)
19. [Where do developers log? an empirical study on logging practices in industry](https://consensus.app/papers/details/20fdff3944695b5ca29453ff606c318a/) (Fu et al., 2014, ICSE Companion)
20. [Characterizing the Natural Language Descriptions in Software Logging Statements](https://consensus.app/papers/details/6b94b979b55552d6a067e81d9ce063f2/) (He et al., 2018, ASE)
21. [Enjoy your observability: an industrial survey of microservice tracing and analysis](https://consensus.app/papers/details/b81cd0b3f00b5f7eb4fb3a437608ba9b/) (Li et al., 2021, Empirical Software Engineering)
22. [Investigating Performance Overhead of Distributed Tracing in Microservices and Serverless Systems](https://consensus.app/papers/details/1c7b6585234c5cfc97f30419c7f5522a/) (Nõu et al., 2025, ICPE Companion)
23. [Fault Analysis and Debugging of Microservice Systems: Industrial Survey, Benchmark System, and Empirical Study](https://consensus.app/papers/details/3944085b10ed520eaabf1f58d3678796/) (Zhou et al., 2018, IEEE Transactions on Software Engineering)
24. [On Observability and Monitoring of Distributed Systems: An Industry Interview Study](https://consensus.app/papers/details/fdef8a7066c152f5b6d1409c2dfc7eae/) (Niedermaier et al., 2019, ICSOC)
25. [STEAM: Observability-Preserving Trace Sampling](https://consensus.app/papers/details/717a3ddfe4095a16a9138879259fd6cb/) (He et al., 2023, ESEC/FSE)
26. [TraceWeaver: Distributed Request Tracing for Microservices Without Application Modification](https://consensus.app/papers/details/8900299321bc5cecbaecf70b11940d1d/) (Ashok et al., 2024, ACM SIGCOMM)
27. [Trace Sampling 2.0: Code Knowledge Enhanced Span-level Sampling for Distributed Tracing](https://consensus.app/papers/details/327e401b6ff157ea8a3d14049ffecb57/) (Wu et al., 2025, ArXiv)
28. [Automated Analysis of Distributed Tracing: Challenges and Research Directions](https://consensus.app/papers/details/4faea77b3dbe5cf3af875f3248cf2eb3/) (Bento et al., 2021, Journal of Grid Computing)
29. [Network-Centric Distributed Tracing with DeepFlow: Troubleshooting Your Microservices in Zero Code](https://consensus.app/papers/details/f0e2180639375735bae338b9469f4207/) (Shen et al., 2023, ACM SIGCOMM)
30. [Characterizing Service Level Objectives for Cloud Services: Realities and Myths](https://consensus.app/papers/details/a2b528cc3c3253e3968552300249a59b/) (Ding et al., 2019, IEEE ICAC)
31. [Nines are Not Enough: Meaningful Metrics for Clouds](https://consensus.app/papers/details/bd0f9b94bd94536c828bd9b8504eb07c/) (Mogul et al., 2019, HotOS)
32. [A Taxonomy of Quality Metrics for Cloud Services](https://consensus.app/papers/details/5d28e529945b5db4939f4e764ec202f0/) (Guerron et al., 2020, IEEE Access)
33. [Management of Service Level Agreements for Cloud Services in IoT: A Systematic Mapping Study](https://consensus.app/papers/details/db15aaa49eb85b62a2e3b5b9a93216b3/) (Mubeen et al., 2017, IEEE Access)
34. [Cloud Uptime Archive: Open-Access Availability Data of Web, Cloud, and Gaming Services](https://consensus.app/papers/details/22545ac91a67509dadd18b39ef109ee2/) (Talluri et al., 2025, IEEE Transactions on Parallel and Distributed Systems)
35. [Methodological Principles for Reproducible Performance Evaluation in Cloud Computing](https://consensus.app/papers/details/67727baace0e5ccb8418c706de11de04/) (Papadopoulos et al., 2019, IEEE Transactions on Software Engineering)
36. [tsdb: A Compressed Database for Time Series](https://consensus.app/papers/details/5d5f5007bdc55c29a7e3b54f8d01050b/) (Deri et al., 2012, PAM)
37. [Gorilla: A Fast, Scalable, In-Memory Time Series Database](https://consensus.app/papers/details/4a15c5025221548f9c567bd87d85bb95/) (Pelkonen et al., 2015, PVLDB)
38. [Chimp: Efficient Lossless Floating Point Compression for Time Series Databases](https://consensus.app/papers/details/f1d837a22c5c54298c444dd06c12443e/) (Liakos et al., 2022, PVLDB)
39. [Time Series Compression Survey](https://consensus.app/papers/details/cc4a7f482ed55f168180fe84e953e3d6/) (Chiarot et al., 2021, ACM Computing Surveys)
40. [Analyzing and Improving Floating-Point Compression for Application Monitoring Time Series](https://consensus.app/papers/details/aa576e801d0d5e1896a9c827e0c03de3/) (Urbanides et al., 2026, SIGMOD Companion)
41. [Towards a Cost vs. Quality Sweet Spot for Monitoring Networks](https://consensus.app/papers/details/9664ee6ba732508298d7289add93e4da/) (Yaseen et al., 2021, ACM HotNets)
42. [Lindorm TSDB: A Cloud-native Time-series Database for Large-scale Monitoring Systems](https://consensus.app/papers/details/f72e8dde8f0a556b926af94ee0182b4d/) (Shen et al., 2023, PVLDB)
43. [Rearchitecting Approximation-First Cloud Telemetry](https://consensus.app/papers/details/8260da3fa0325527b93143d1882c43db/) (Zhu et al., 2025, ACM SIGCOMM Posters and Demos)
44. [Mach: A Pluggable Metrics Storage Engine for the Age of Observability](https://consensus.app/papers/details/ccb509c7b6115e4fbb8000c7c5354ca5/) (Solleza et al., 2022)
45. [Failures and Fixes: A Study of Software System Incident Response](https://consensus.app/papers/details/56c33e60d1f353298e80685634970bf8/) (Sillito et al., 2020, ICSME)
46. [AutoARTS: Taxonomy, Insights and Tools for Root Cause Labelling of Incidents in Microsoft Azure](https://consensus.app/papers/details/064fac770e8a5e42875326d49f6d614b/) (Dogga et al., 2023)
47. [Characterizing the System Evolution That is Proposed After a Software Incident](https://consensus.app/papers/details/ae27e2542544570d98f62bdfed802776/) (Pope et al., 2025, ICSME)
48. [Learning From Software Failures: A Case Study at a National Space Research Center](https://consensus.app/papers/details/b1dcd0888d4d5d96917e4a2c99cabeac/) (Anandayuvaraj et al., 2025, ESEC/FSE)
49. [Learning From Lessons Learned: Preliminary Findings From a Study of Learning From Failure](https://consensus.app/papers/details/b9f2d0314c935446b651b182fee6e6b7/) (Sillito et al., 2024, CHASE)
50. [Automatic Root Cause Analysis via Large Language Models for Cloud Incidents](https://consensus.app/papers/details/680bdbc5d6385f15a7d3c847c0e67c99/) (Chen et al., 2023, EuroSys)
51. [How to fight production incidents?: an empirical study on a large-scale cloud service](https://consensus.app/papers/details/d9ac79d221f35dd496e9990d7df5e25b/) (Ghosh et al., 2022, ACM SoCC)
52. [Rethinking software misconfigurations in the real world: an empirical study and literature analysis](https://consensus.app/papers/details/656923afae0952678646e66dff6d7cda/) (Liu et al., 2024, Empirical Software Engineering)
53. [Failing and Learning: A Study of What is Learned About Reliability From Software Incidents](https://consensus.app/papers/details/ab18f249c2975b40a41a0adb0ccb5f38/) (Sillito et al., 2024, ISSREW)
54. [FaultProfIT: Hierarchical Fault Profiling of Incident Tickets in Large-Scale Cloud Systems](https://consensus.app/papers/details/44c31564e21f59ae82167e74372c013a/) (Huang et al., 2024, ICSE-SEIP)
