# Observability — Practice Evidence

- **Area:** `observability`
- **Banks:** `domain/src/observability_questions/{on_call_developer,service_owner,sre,principal_sre}.ts`
- **Maturity:** L4
- **Passes:** 7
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
| observability-01 | Logging is pervasive in production codebases and developers do not get log messages right on the first attempt, spending significant later effort modifying them | strong | Four C/C++ server projects, replicated across 21 Apache Java projects. Says logging is maintained, not that it is maintained well | [7] | `on_call_developer.ts#2:key`, `sre.ts#47:key`, `principal_sre.ts#65:key` |
| observability-02 | Between 20 and 45 percent of logging statements change over their lifetime, and the median time from introduction to first change is 1 to 17 days | moderate | Four open-source Java applications. The range is across projects, not a rate any one project shows | [10] | `service_owner.ts#11:key`, `principal_sre.ts#29:key`, `on_call_developer.ts#65:key`, `sre.ts#83:key` |
| observability-03 | Log-processing tools that depend on unstable logging statements break, so tool authors must select which statements they depend on | moderate | Tools that key on statement text. A tool keying on a stable event id is not exposed this way | [10] | `service_owner.ts#12:key`, `principal_sre.ts#30:key`, `on_call_developer.ts#66:key`, `service_owner.ts#83:key` |
| observability-04 | Files containing logging statements have higher post-release defect densities than files without them, in 7 of 8 studied releases | moderate | Hadoop and JBoss, 8 releases. Correlational, and the direction is not established. See `-06` | [9] | `on_call_developer.ts#35:key`, `service_owner.ts#54:key`, `on_call_developer.ts#71:key`, `principal_sre.ts#91:key` |
| observability-05 | Log-related product and process metrics correlate with post-release defects about as strongly as pre-release defect counts, and add up to 40 percent explanatory power over traditional metrics | moderate | The same two platform systems. Explanatory power over a defect model, not a causal contribution | [9] | `on_call_developer.ts#36:key`, `sre.ts#53:key`, `service_owner.ts#71:key`, `principal_sre.ts#89:key` |
| observability-06 | Removing logging is not a way to improve code quality: developers log where they are concerned, so heavily logged files deserve more inspection rather than fewer logs | moderate | The authors' own reading of `-04` and `-05`. It bounds the inference, it is not a separate measurement | [9] | `on_call_developer.ts#6:key`, `sre.ts#35:key`, `sre.ts#89:key` |
| observability-07 | Logging practice is highly inconsistent in density and log level both across projects and within a single project, while the choice of what context to log is consistent to a fair degree | strong | 28 top open-source projects. Density and level vary; the choice of context does not | [12] | `on_call_developer.ts#27:key`, `on_call_developer.ts#47:key`, `principal_sre.ts#66:key`, `sre.ts#84:key` |
| observability-08 | Bug reports that contain log messages take longer to resolve than bug reports without them | contested | Apache Java projects. This reverses the original C/C++ finding, so the ecosystem is the boundary and neither direction is settled | [8] | — |
| observability-09 | A higher proportion of logging-code changes are quality edits, meaning formatting, style and spelling, than are co-changes with the feature the log describes | moderate | Apache Java projects, measured on log-statement diffs | [8] | `on_call_developer.ts#29:key`, `sre.ts#48:key`, `on_call_developer.ts#83:key` |
| observability-10 | Developers' stated intentions about what they log are frequently not realised in the source code, with code containing no log statements the same developers claimed to have inserted | moderate | One big-data company, interviews plus source analysis. A gap between stated intent and code, not a measure of log quality | [13] | `on_call_developer.ts#30:key`, `service_owner.ts#65:key`, `principal_sre.ts#83:key` |
| observability-11 | Developers weigh a wide range of logging benefits and costs and balance them with ad hoc strategies rather than a stated policy | moderate | 66 developers surveyed and 223 issue reports. What developers weigh, not what is optimal | [14] | `on_call_developer.ts#31:key`, `service_owner.ts#49:key`, `sre.ts#65:key`, `principal_sre.ts#84:key` |
| observability-12 | Exposing users' sensitive information is one of the costs developers name for logging | moderate | Named by developers as a cost. The frequency of actual leaks is not measured here | [14] | `service_owner.ts#8:key`, `on_call_developer.ts#48:key`, `sre.ts#66:key` |
| observability-13 | Defective logging statements stay unreported for a median of about 320 days and are then fixed in a median of about 5 days | moderate | Two large open-source systems. Median unreported time, so the tail is much longer | [11] | `service_owner.ts#17:key`, `on_call_developer.ts#53:key`, `sre.ts#54:key`, `service_owner.ts#72:key`, `principal_sre.ts#71:key` |
| observability-14 | The developer who fixes a log-related issue is often neither the author of the logging statement nor the owner of the method containing it | moderate | The same two systems. Ownership at the time of the fix, not authorship of the defect | [11] | `on_call_developer.ts#37:key`, `service_owner.ts#55:key`, `on_call_developer.ts#89:key`, `principal_sre.ts#90:key` |
| observability-15 | Duplicate logging statements are a code smell, and 83 percent of the problematic instances sit inside cloned code, 17 percent of them in micro-clones that clone detectors miss | moderate | Five large open-source systems, over 4K duplicate statements manually studied | [18] | `principal_sre.ts#18:key`, `service_owner.ts#35:key`, `principal_sre.ts#55:key`, `on_call_developer.ts#72:key`, `service_owner.ts#89:key` |
| observability-16 | In the Linux kernel, logging code is about 3.73 percent of source lines and appears in 72.36 percent of files, and its use declined by 9.27 percent between v4.3 and v5.3 | moderate | The Linux kernel between v4.3 and v5.3. A kernel is not an application, and the decline is that window only | [17] | `service_owner.ts#29:key`, `principal_sre.ts#48:key`, `service_owner.ts#66:key`, `on_call_developer.ts#84:key` |
| observability-17 | Logging density and log-level choice vary across subsystems with no apparent reason, which indicates developers apply different criteria rather than a shared convention | strong | Linux subsystems, and corroborated across 28 projects by `-07`. Absence of a stated reason is not proof of no reason | [17] | `sre.ts#29:key` |
| observability-18 | Logging research concentrates on where to log and what to log, while why to log and how well the logging performs are comparatively unstudied | strong | A mapping study of 56 primary studies. A statement about the research, not about any team | [15] | `principal_sre.ts#11:key`, `service_owner.ts#30:key`, `principal_sre.ts#67:key`, `sre.ts#85:key` |
| observability-19 | Most logging research addresses log preprocessing and analysis rather than the act of writing log statements, and several problems practitioners actually ask about are not covered by the literature at all | strong | A review of 204 papers and 20,766 StackOverflow questions. The uncovered topics are the ones users ask about | [16] | `principal_sre.ts#12:key`, `sre.ts#30:key` |
| observability-20 | Where to log is predictable from the surrounding code with high accuracy, which means log placement follows regularities developers do not state | moderate | Two Microsoft systems of 2.5M and 10.4M lines, validated with 54 developers. Predictability is not correctness | [19] | `sre.ts#13:key`, `principal_sre.ts#31:key`, `on_call_developer.ts#67:key`, `service_owner.ts#84:key` |
| observability-21 | Distributed tracing imposes measurable production overhead, with reported throughput reductions of 19 to 80 percent and latency increases up to 175 percent depending on configuration and environment | moderate | OpenTelemetry and Elastic APM on microservice and serverless workloads. The range is across configurations, so no single figure is the cost | [22] | `service_owner.ts#13:key`, `on_call_developer.ts#50:key`, `service_owner.ts#68:key`, `principal_sre.ts#86:key` |
| observability-22 | The largest single source of distributed tracing overhead is serialising trace data for export, not the act of recording spans | moderate | The same two frameworks. Holds where trace data is exported off-host | [22] | `on_call_developer.ts#32:key`, `service_owner.ts#52:key`, `principal_sre.ts#68:key`, `sre.ts#86:key` |
| observability-23 | Uniform trace sampling does not preserve observability, because traces follow a long-tail distribution and the rare traces that matter are the ones a uniform sample drops | moderate | Traces with a long-tail distribution, which is the common case rather than a guarantee | [25] | `service_owner.ts#5:key`, `on_call_developer.ts#54:key`, `sre.ts#71:key` |
| observability-24 | Trace-level sampling that keeps only anomalous traces discards the normal traces needed for comparison, which span-level sampling avoids while still cutting stored volume by about 81 percent | moderate | Two open-source microservice benchmarks. The 81 percent is those systems, not a constant | [27] | `principal_sre.ts#8:key`, `service_owner.ts#45:key`, `sre.ts#36:key`, `on_call_developer.ts#73:key`, `service_owner.ts#90:key` |
| observability-25 | Requiring every component to be instrumented to propagate trace context has measurably slowed the adoption of distributed tracing | moderate | Offered as the motivation for instrumentation-free tracing. Adoption is observed, the causal share is not measured | [26] | `sre.ts#11:key`, `service_owner.ts#31:key`, `sre.ts#67:key`, `service_owner.ts#85:key` |
| observability-26 | Large microservice organisations converge on a tracing and analysis pipeline, and the differences between their implementations are trade-offs rather than maturity levels | moderate | Ten companies running large microservice systems. Convergence on a pipeline, not on its contents | [21] | `service_owner.ts#36:key`, `sre.ts#55:key`, `sre.ts#72:key`, `on_call_developer.ts#90:key` |
| observability-27 | Trace analysis in industry is done with visualisation and statistical metrics, while machine learning and data mining techniques are seldom used | moderate | The same ten companies, as of 2021 | [21] | `service_owner.ts#18:key`, `on_call_developer.ts#55:key`, `principal_sre.ts#53:key`, `principal_sre.ts#72:key`, `sre.ts#90:key` |
| observability-28 | Existing industrial microservice debugging practice measurably improves when tracing and visualisation are introduced, rather than being replaced by them | strong | A benchmark system with 22 replicated industrial fault cases. Improvement over the practices those teams had | [23] | `principal_sre.ts#20:key`, `sre.ts#37:key`, `principal_sre.ts#54:key` |
| observability-29 | Observability of a distributed system is limited by organisational factors as much as technical ones, and practitioners report needing a strategy with roles and responsibilities rather than more tooling | moderate | 28 semi-structured interviews with practitioners. What they report needing, not a measured effect | [24] | `sre.ts#12:key`, `on_call_developer.ts#49:key`, `principal_sre.ts#47:key`, `service_owner.ts#67:key` |
| observability-30 | There is a discrepancy in how important observability is judged to be between management and developers, which practitioners name as a barrier | moderate | The same interviews. A perception gap, reported by practitioners rather than measured on both sides | [24] | `principal_sre.ts#13:key`, `sre.ts#31:key` |
| observability-31 | Published real-world SLOs rarely promise response times under 10 milliseconds at the 90th percentile or above | moderate | 75 SLOs mined from published web documents. What is published, which need not be what is promised in a contract | [30] | `on_call_developer.ts#15:key`, `on_call_developer.ts#56:key`, `sre.ts#57:key`, `sre.ts#92:key` |
| observability-32 | Existing cloud SLOs are written to defend against corner cases rather than to describe normal behaviour, which is why they are hard to define and easy to misread | moderate | An argued position at a workshop, not a measurement. Treat the reasoning as the evidence and do not key a number to it | [31] | `sre.ts#7:key`, `principal_sre.ts#10:key`, `principal_sre.ts#9:key`, `on_call_developer.ts#74:key` |
| observability-33 | Only about 10 percent of proposed cloud quality metrics have been empirically validated, and most evaluate performance efficiency rather than other qualities | strong | 84 studies and 470 metric operationalizations to 2018. A statement about the metrics literature | [32] | `principal_sre.ts#22:key`, `on_call_developer.ts#39:key`, `service_owner.ts#38:key`, `on_call_developer.ts#75:key`, `on_call_developer.ts#92:key` |
| observability-34 | Research on service level agreements is dominated by academic and controlled settings rather than industrial ones, and concrete metrics for assessing quality of service in them are scarce | strong | 328 primary studies. About where SLA research is done, not about whether SLAs work | [33] | `on_call_developer.ts#38:key`, `principal_sre.ts#38:key`, `service_owner.ts#74:key`, `on_call_developer.ts#93:key` |
| observability-35 | High-level user-facing services fail less often than the low-level infrastructure services beneath them, which is attributed to fault tolerance at the higher layer | moderate | Failure reports from users and operators across web, cloud and gaming services. Attribution to fault tolerance is the authors' reading | [34] | `principal_sre.ts#2:key`, `on_call_developer.ts#12:key`, `on_call_developer.ts#76:key`, `principal_sre.ts#74:key`, `sre.ts#93:key` |
| observability-36 | Few published cloud performance studies follow established methodological principles for reproducible measurement | strong | Top cloud conferences and journals, 2012 to 2017, against eight named principles | [35] | `principal_sre.ts#23:key`, `on_call_developer.ts#40:key`, `principal_sre.ts#39:key`, `principal_sre.ts#75:key`, `service_owner.ts#92:key` |
| observability-37 | Clinician acceptance of a decision-support alert falls by about 30 percent for each additional alert received in the same encounter, and by about 10 percent for each five-percentage-point rise in repeated alerts | strong | 112 ambulatory primary care clinicians over 3.5 years, in clinical decision support. **Not measured on a software paging rota**, and `-66` says why that gap matters | [1] | `on_call_developer.ts#41:key`, `on_call_developer.ts#59:key` |
| observability-38 | Repeated alerts for the same subject, rather than time-based desensitisation, are what measurably reduce alert acceptance | moderate | The same clinical cohort. Repetition rather than elapsed time is what the study isolates | [1] | `service_owner.ts#25:key`, `sre.ts#41:key`, `on_call_developer.ts#77:key`, `principal_sre.ts#95:key` |
| observability-39 | Alert fatigue is not binary but a continuum, and it arises from alert design and organisational norms as much as from alert volume | strong | A scoping review of 32 publications on clinical alarm fatigue. Healthcare settings only | [5] | `on_call_developer.ts#8:key`, `on_call_developer.ts#22:key`, `service_owner.ts#3:key`, `on_call_developer.ts#78:key`, `sre.ts#77:key` |
| observability-40 | Alert fatigue is poorly operationalised as a measure: reviews find no consistent definition and most studies report only quantity, override rate and acceptance rate | strong | A systematic review of 22 systematic reviews in clinical decision support. About how alert fatigue is measured, not about its size | [6] | `principal_sre.ts#24:key`, `service_owner.ts#40:key`, `principal_sre.ts#61:key`, `service_owner.ts#77:key`, `on_call_developer.ts#95:key` |
| observability-41 | Alert fatigue is documented as a cause of missed critical signals and of analyst burnout in security operations centres | strong | Security operations centres. A different alert economy from an application on-call rota, though closer to it than the clinical setting | [4] | `principal_sre.ts#25:key`, `service_owner.ts#42:key`, `on_call_developer.ts#79:key`, `service_owner.ts#95:key` |
| observability-42 | Troubleshooting guides are widely used by on-call engineers and measurably reduce mitigation effort, while being commonly incomplete and unstructured | moderate | Over 4K troubleshooting guides mapped to incidents at Microsoft, with feedback from 400 on-call engineers | [3] | `on_call_developer.ts#17:key`, `on_call_developer.ts#45:key`, `on_call_developer.ts#64:key`, `sre.ts#80:key` |
| observability-43 | Prescriptive hours-of-work limits reduce on-call fatigue but can raise workload elsewhere, so a limit alone may not reduce overall risk | moderate | On-call work across occupations, from a systematic review of 17 studies. Hours limits, not paging volume | [2] | `on_call_developer.ts#42:key`, `service_owner.ts#59:key`, `sre.ts#61:key`, `principal_sre.ts#96:key` |
| observability-44 | Very little research exists on fatigue-management strategies for on-call workers beyond hours limits, with training, education and protected naps the practices that have any supporting evidence | strong | The same review. A statement about the evidence base, and the strongest reason to bound `-37` to `-41` | [2] | `sre.ts#25:key`, `principal_sre.ts#41:key`, `service_owner.ts#78:key`, `on_call_developer.ts#96:key` |
| observability-45 | Query time in a monitoring store rises with the cardinality of the data and the number of measurements, which forces teams to keep fewer metrics at lower frequency to hold access times acceptable | moderate | Large-scale network monitoring in 2012. The mechanism holds; the absolute limits are that era's hardware | [36] | `service_owner.ts#1:key`, `sre.ts#32:key`, `on_call_developer.ts#68:key`, `sre.ts#87:key` |
| observability-46 | Delta-of-delta timestamp encoding with XOR-compressed floats cuts monitoring time-series storage by about ten times, which is what makes holding the recent window in memory affordable | strong | Facebook's production monitoring workload. Ten times is that workload against its own prior encoding, not a general constant | [37][38] | `sre.ts#14:key`, `service_owner.ts#32:key`, `principal_sre.ts#52:key`, `on_call_developer.ts#69:key`, `on_call_developer.ts#86:key` |
| observability-47 | Users of monitoring systems place little weight on individual data points and much more on aggregate analysis, and recent points are worth far more than old ones for diagnosing an ongoing problem | moderate | Users of one production monitoring system. A statement about how monitoring data is read, not about all time series | [37] | `on_call_developer.ts#26:key`, `on_call_developer.ts#51:key`, `sre.ts#50:key`, `sre.ts#88:key` |
| observability-48 | A monitoring store can deliberately trade the loss of small amounts of data on the write path for staying available to writes and reads during failures | moderate | A deliberate design choice in one system, which is available only where the recent window matters more than completeness | [37] | `principal_sre.ts#21:key`, `service_owner.ts#33:key`, `sre.ts#68:key`, `service_owner.ts#86:key` |
| observability-49 | Application monitoring data is far more repetitive than the finance and meteorology benchmarks that compression algorithms are evaluated on, so published compression results do not transfer to it unchanged | moderate | A large-scale application monitoring dataset against finance and meteorology benchmarks | [40] | `service_owner.ts#47:key`, `principal_sre.ts#49:key`, `on_call_developer.ts#85:key` |
| observability-50 | Selecting a compressor per block from the statistical profile of that block beats any single algorithm on monitoring data, at negligible overhead | moderate | The same dataset. Near-optimal within 2 percent there, not everywhere | [40] | `principal_sre.ts#16:key`, `sre.ts#33:key`, `principal_sre.ts#50:key`, `service_owner.ts#69:key`, `service_owner.ts#87:key` |
| observability-51 | General-purpose compression would shrink time-series data effectively but imposes computational overhead that a time-series system cannot absorb at ingest rate | moderate | Time-series ingest paths. The overhead is a problem at ingest rate, not for archived data | [38][39] | `sre.ts#15:key`, `service_owner.ts#50:key`, `principal_sre.ts#69:key`, `principal_sre.ts#87:key` |
| observability-52 | Monitoring signals can be treated as sampled time series, which means sampling theory bounds how much of a collection interval is wasted effort | moderate | Datacenter network measurement systems. Savings are shown to be possible, not realised in production | [41] | `principal_sre.ts#4:key`, `principal_sre.ts#17:key`, `sre.ts#34:key`, `principal_sre.ts#51:key` |
| observability-53 | Time-series databases degrade once the number of distinct metrics becomes massive, and again on queries that span many metrics at once | moderate | Massive active metric counts and multi-metric queries. Both systems are their authors' own, so the comparison is not independent | [42][44] | `service_owner.ts#15:key`, `on_call_developer.ts#52:key`, `sre.ts#51:key`, `principal_sre.ts#70:key` |
| observability-54 | Rule queries over telemetry are expensive because of raw ingestion, repeated computation and storage together, not because of any one of the three | moderate | Prometheus-style rule queries. A demonstration rather than a production evaluation | [43] | `on_call_developer.ts#33:key`, `service_owner.ts#51:key`, `sre.ts#69:key` |
| observability-55 | Failures cascade through a system into major outages, and engineers commonly do not learn the scaling limits of the systems they support until those limits are exceeded | moderate | 30 incidents, fifteen from interviews and fifteen from public reports | [45] | `on_call_developer.ts#16:key`, `principal_sre.ts#5:key`, `sre.ts#63:key`, `service_owner.ts#98:key` |
| observability-56 | A production incident rarely has one root cause, and labelling it with a single one is error-prone and loses the contributing factors that actually produced it | strong | Over 2000 incidents across 450+ Azure services, with 30 incidents corroborating. About contributing factors, not about blame | [46][45] | `service_owner.ts#7:key`, `sre.ts#4:key`, `on_call_developer.ts#18:key`, `on_call_developer.ts#80:key` |
| observability-57 | Ad hoc root-cause taxonomies do not reflect the range of contributing factors found in production incidents | moderate | The same Azure corpus. Ad hoc taxonomies specifically, not all taxonomies | [46] | `sre.ts#26:key`, `service_owner.ts#43:key`, `principal_sre.ts#62:key`, `sre.ts#81:key`, `on_call_developer.ts#98:key` |
| observability-58 | Action items proposed after a postmortem mostly aim at performance efficiency and reliability, and are scoped narrowly to the incident that produced them rather than to the class of failure | moderate | 359 action items from 75 public incident reports. What is proposed, not what is done: see `-59` | [47] | `service_owner.ts#26:key`, `principal_sre.ts#44:key`, `on_call_developer.ts#81:key`, `principal_sre.ts#80:key`, `sre.ts#98:key` |
| observability-59 | Learning from failure is informal, ad hoc and inconsistently integrated into the development lifecycle even where failure is catastrophic, and recurring failures persist where no structured process exists | moderate | 10 interviews at a national space research centre plus 5 at other high-reliability organisations. Small, and deliberately at the reliable end | [48] | `sre.ts#27:key`, `sre.ts#44:key`, `principal_sre.ts#63:key`, `service_owner.ts#99:key` |
| observability-60 | Turning what was learned from a failure into an actual reliability improvement is not straightforward, and an established postmortem process does not by itself achieve it | moderate | Preliminary findings from 13 incident reports and 7 interviews. Directionally consistent with `-59`, and thinner | [49] | `principal_sre.ts#6:key`, `sre.ts#45:key`, `service_owner.ts#80:key`, `on_call_developer.ts#99:key` |
| observability-61 | Root-cause analysis from logs and traces is laborious and error-prone for on-call engineers, which is why it is the incident-management step most targeted for automation | moderate | Cloud incidents at Microsoft. The motivation for automating RCA, so it is stated by people building the automation | [50] | `on_call_developer.ts#19:key`, `principal_sre.ts#45:key`, `service_owner.ts#64:key`, `service_owner.ts#81:key`, `principal_sre.ts#98:key` |
| observability-62 | High-severity incidents in a large cloud service are prolonged by gaps in the detection and mitigation process rather than by the fault alone | moderate | Hundreds of high-severity incidents in Microsoft Teams. One service, one company | [51] | `sre.ts#8:key`, `service_owner.ts#27:key`, `service_owner.ts#63:key`, `sre.ts#82:key`, `principal_sre.ts#99:key` |
| observability-63 | Real-world software misconfigurations fall into four root-cause classes: constraint violation, resource unavailability, component integration error, and misinterpretation of configuration semantics | moderate | 772 real-world misconfiguration issues. A classification, not a frequency ranking | [52] | `on_call_developer.ts#20:key`, `service_owner.ts#44:key`, `on_call_developer.ts#82:key`, `principal_sre.ts#81:key`, `sre.ts#99:key` |
| observability-64 | What a postmortem records about people, as designers, operators and responders, is a substantial part of what is learned about the reliability of a system | moderate | 89 failures documented in 70 incident reports, analysed qualitatively | [53] | `principal_sre.ts#27:key`, `on_call_developer.ts#46:key`, `sre.ts#62:key`, `on_call_developer.ts#100:key` |
| observability-65 | Manual labelling of only the most severe incidents gives a skewed picture of fault patterns, and labelling at full volume reveals trends the severe-only sample misses | moderate | Over 10,000 incidents across 30+ cloud services at one provider, deployed for six months | [54] | `sre.ts#28:key`, `service_owner.ts#46:key`, `service_owner.ts#82:key`, `principal_sre.ts#100:key` |
| observability-66 | The software-engineering burnout literature measures workload, culture and role clarity, and does not isolate paging volume or alert load as a factor, so findings about alert fatigue in other settings have no software equivalent to be checked against | moderate | Two systematic reviews of software-engineering burnout, one mapping 92 articles and one synthesising 44 studies over 16,086 participants. An absence in the literature, which is weaker than a measured null result | [55][56][57] | `on_call_developer.ts#43:key`, `service_owner.ts#60:key`, `sre.ts#60:key`, `principal_sre.ts#77:key`, `sre.ts#95:key` |
| observability-67 | The measured drivers of developer burnout are organisational rather than tooling: culture, climate for learning, belonging and inclusiveness predict work satisfaction, which predicts reduced burnout | strong | 3,281 developers at one multinational, with a 13,000-respondent replication of the attrition half. Organisational factors, measured without any on-call variable | [58][59] | `sre.ts#24:key`, `sre.ts#42:key` |
| observability-68 | More dashboards mean more observability | folklore | — | — | — |
| observability-69 | Buying an observability platform makes an uninstrumented service observable | folklore | — | — | — |
| observability-70 | Tracing every request is the safe default, because any sampling loses something you might later need | folklore | — | — | — |
| observability-71 | An objective is a target to hit, so a service comfortably above its SLO is a service doing well | folklore | — | — | — |
| observability-72 | A postmortem should identify the root cause, meaning one cause | folklore | — | — | — |
| observability-73 | An incident that has been mitigated is an incident that has been understood | folklore | — | — | — |
| observability-74 | Measuring what engineers do improves what they deliver | folklore | — | — | — |
| observability-75 | Logging more is safer than logging less, because storage is cheap | folklore | — | — | — |
| observability-76 | Industrial decision-makers do not perceive monitoring as a key asset, even though application downtime correlates with the automation and responsiveness that monitoring enables | moderate | Interviews and a survey of 140+ practitioners across 70+ organisations, as of 2020. Correlational | [60] | `service_owner.ts#10:key`, `service_owner.ts#57:key`, `service_owner.ts#75:key`, `principal_sre.ts#92:key` |
| observability-77 | Incidents are commonly discovered by clients rather than by the owners of the application | moderate | The same industrial survey. What practitioners report, not a measured detection rate | [60] | `principal_sre.ts#7:key`, `on_call_developer.ts#62:key`, `service_owner.ts#62:key` |
| observability-78 | Industrial monitoring is commonly done with crude tooling rather than with the capable tools the market offers, and the investment required is the reported reason | moderate | The same survey. Tool choice as of 2020, which moves faster than the finding | [60] | `on_call_developer.ts#34:key`, `principal_sre.ts#34:key`, `on_call_developer.ts#70:key`, `on_call_developer.ts#87:key` |
| observability-79 | Observability design decisions are typically made on professional intuition rather than by any systematic method, although fault observability can be turned into a testable and quantifiable property | moderate | Cloud-native microservice applications. The testable framing is demonstrated on one open-source application | [61][62] | `principal_sre.ts#14:key`, `service_owner.ts#9:key` |
| observability-80 | Electronic monitoring of workers shows no evidence of improving performance and is associated with increased stress, while monitoring that is more transparent and less invasive produces more positive attitudes | strong | A meta-analysis of 94 samples and 23,461 workers, about monitoring **people** rather than systems. It bounds what a dashboard of engineer activity can be expected to achieve, and says nothing about monitoring a service | [63] | `principal_sre.ts#26:key`, `on_call_developer.ts#60:key`, `sre.ts#59:key` |
| observability-81 | Widely held developer beliefs are supported only sporadically in project data: a large effect can appear in one release and vanish in the next, which is why a belief formed on prior work need not hold on current work | moderate | Ten beliefs checked across 300,000+ changes in dozens of open-source projects. About belief formation, not about any one belief | [64] | `principal_sre.ts#28:key`, `principal_sre.ts#46:key`, `sre.ts#64:key`, `principal_sre.ts#82:key`, `service_owner.ts#100:key` |
| observability-82 | Most of the latency tail is not made of rare slow requests but of ordinary requests queued behind them, so head-of-line blocking magnifies rare hiccups even at modest load | moderate | Interactive services with high service-time disparity. The magnification depends on that disparity | [65] | `on_call_developer.ts#11:key`, `sre.ts#38:key`, `principal_sre.ts#58:key`, `service_owner.ts#93:key` |
| observability-83 | Improving a system's queueing behaviour often yields more tail-latency benefit than mitigating the individual hiccups that lengthen service time | moderate | The same class of interactive services. A comparison of where effort pays, not a claim that hiccups do not matter | [65] | `service_owner.ts#19:key`, `principal_sre.ts#40:key`, `sre.ts#74:key`, `principal_sre.ts#93:key` |
| observability-84 | Tail latency has hardware, operating-system and application sources together — background interference, request reordering, interrupt routing, power saving and NUMA effects — and removing them moved one server's 99.9th percentile from about 5 ms to about 32 microseconds | moderate | Memcached, nginx and a null RPC service on Linux at 80 percent utilisation. The magnitudes are that setup | [66] | `sre.ts#19:key`, `service_owner.ts#56:key`, `sre.ts#58:key` |
| observability-85 | Throughput, energy and tail latency trade against one another, so a tail objective is paid for with one of the other two | moderate | The same multi-core server measurements. A trade-off shown, not quantified for every workload | [66] | `sre.ts#20:key`, `service_owner.ts#39:key`, `sre.ts#75:key`, `service_owner.ts#94:key` |
| observability-86 | Strict tail-latency requirements limit utilisation and efficiency in datacenters, which is why latency-critical workloads are provisioned differently from throughput ones | moderate | Latency-critical datacenter applications. The limit is on how hard the fleet can be packed | [67] | `on_call_developer.ts#13:key`, `on_call_developer.ts#57:key`, `sre.ts#56:key`, `principal_sre.ts#76:key` |
| observability-87 | Tail-latency measurements are commonly wrong for methodological reasons: poor load-tester design, statistically inaccurate aggregation and improper attribution together produce misleading conclusions | moderate | Server workload evaluation. About how the tail is measured, not about any system's actual tail | [68] | `service_owner.ts#20:key`, `sre.ts#39:key`, `principal_sre.ts#56:key`, `service_owner.ts#76:key`, `on_call_developer.ts#94:key` |
| observability-88 | The page-load metrics that are simple to collect are knowingly inaccurate as proxies for user experience, and the metrics that correlate better with it are complex enough to be confined to lab conditions | moderate | Web quality of experience on the Alexa top 100. The trade-off is between fidelity and cost of measurement | [69] | `on_call_developer.ts#14:key`, `sre.ts#40:key`, `principal_sre.ts#57:key`, `sre.ts#76:key`, `principal_sre.ts#94:key` |
| observability-89 | A user's experience of an interactive application is a series of waiting times rather than one page load, and perceived quality follows a logarithmic relationship with interactive load time | moderate | Web map applications in a subjective study. The logarithmic shape is that use case | [70] | `service_owner.ts#21:key`, `on_call_developer.ts#58:key`, `service_owner.ts#58:key`, `sre.ts#94:key` |
| observability-90 | Even in steady state, 38 percent of Java microbenchmarks show a 99th-percentile execution time more than 30 percent above their median, and the worst observed case is 659 times the median | moderate | 586 microbenchmarks from 30 Java systems. Microbenchmarks, not production services | [71] | `on_call_developer.ts#28:key`, `service_owner.ts#53:key`, `principal_sre.ts#73:key`, `sre.ts#91:key` |
| observability-91 | Queueing-theoretic models bound what a system targeting tail latency can achieve, so a proposed objective can be checked against the model before it is promised | moderate | Systems whose service-time distribution can be modelled. A bound, not a prediction | [72] | `sre.ts#21:key`, `service_owner.ts#37:key` |
| observability-92 | Under a fixed alert budget no anomaly detector dominates, and rankings that look clear under unconstrained metrics can reverse once the alert workload a team can actually absorb is enforced | moderate | Two industrial control-system benchmarks, six detectors. The reversal is the finding, not any detector's ranking | [73] | `service_owner.ts#22:key`, `principal_sre.ts#42:key`, `principal_sre.ts#59:key`, `service_owner.ts#79:key`, `sre.ts#96:key` |
| observability-93 | Point-level detection scores do not imply event-level detection, and threshold choice with minimum-duration filtering substantially changes what is alerted on | moderate | Seven methods on two industrial benchmarks. Event-level against point-level evaluation | [74] | `service_owner.ts#23:key`, `sre.ts#43:key`, `sre.ts#78:key`, `service_owner.ts#96:key` |
| observability-94 | Several widely used anomaly-detection evaluation metrics resist random-score inflation poorly, so a strong reported score need not mean the detector found anything real | moderate | Over twenty metrics compared under genuine, random and oracle detection. About the metrics, not the detectors | [75] | `sre.ts#22:key`, `service_owner.ts#41:key`, `principal_sre.ts#78:key`, `on_call_developer.ts#97:key` |
| observability-95 | There is no single best anomaly-detection algorithm across workloads: large comparative evaluations find strengths and weaknesses that depend on the data, the anomaly type and the threshold | strong | 71 algorithms over 976 datasets, and a second study of 17 algorithms. Time-series anomaly detection specifically | [76][77] | `on_call_developer.ts#23:key`, `principal_sre.ts#43:key`, `principal_sre.ts#60:key`, `principal_sre.ts#97:key` |
| observability-96 | Static thresholds produced overwhelming alert fatigue in one production support setting while machine-learning detectors proved uninterpretable, and simple interpretable rules against a seasonal baseline restored operator trust | moderate | One organisation's experience report. Trust is reported by operators, not measured | [78] | `on_call_developer.ts#21:key`, `sre.ts#23:key`, `sre.ts#79:key`, `service_owner.ts#97:key` |
| observability-97 | False positive rates that look negligible accumulate into frequent alerts once a detector runs continuously across many features, and correcting for the multiplicity costs true-positive sensitivity | moderate | Five drift detectors under continuous monitoring. The stability against sensitivity trade-off is general; the detector rankings are not | [79] | `service_owner.ts#24:key`, `on_call_developer.ts#61:key`, `service_owner.ts#61:key`, `principal_sre.ts#79:key`, `sre.ts#97:key` |
| observability-98 | Most logging overhead comes from a small number of log templates, so reducing a few hotspots cuts a large share of the cost: one industrial system fell from 19.7 PB a day to 12.0 PB, about 39 percent | moderate | WeChat, over two months. The proportion is that system's; the hotspot shape is what generalises | [80] | `on_call_developer.ts#24:key`, `sre.ts#6:key` |
| observability-99 | Logging can be run to a budget, deciding what to emit against a maximum volume per interval rather than against a level, and doing so controls overhead while preserving diagnostic value | moderate | An open-source system and one Microsoft online service. A mechanism shown to work, not a default | [81] | `service_owner.ts#14:key`, `principal_sre.ts#32:key`, `sre.ts#52:key`, `on_call_developer.ts#88:key` |
| observability-100 | Operations teams collect observability data indiscriminately out of fear of missing out, and collecting selectively by real-time need cut log volume by as much as 95 percent while preserving quality for downstream diagnosis | moderate | Cloud-native microservice deployments, evaluated on post-hoc diagnosis tasks. The 95 percent is that setting | [82][83] | `sre.ts#16:key`, `principal_sre.ts#33:key`, `sre.ts#70:key`, `service_owner.ts#88:key` |
| observability-101 | Longer log retention gives diminishing operational returns: cutting a 90-day window to 14 days reduced storage cost by up to 78 percent while preserving more than 97 percent of the logs actually accessed during debugging | moderate | Synthetic log datasets modelled on small cloud deployments. The shape of the curve is the finding, not the exact percentages | [84] | `on_call_developer.ts#25:key`, `service_owner.ts#34:key`, `service_owner.ts#70:key`, `principal_sre.ts#88:key` |
| observability-102 | Sampling before analysis discards data before its diagnostic value is known, and deciding after a lightweight analysis retains far more of the critical material at the same sampling rate | moderate | Three microservice datasets at a 2.5 percent sampling rate. The gap over sample-first methods is large there and is not a constant | [85] | `service_owner.ts#16:key`, `principal_sre.ts#35:key`, `service_owner.ts#73:key`, `on_call_developer.ts#91:key` |
| observability-103 | Keeping or discarding whole traces balances the storage trade-off badly: parsing traces into common patterns and variable parameters kept every request while cutting trace storage to about 3 percent | moderate | Production traces with high commonality. Traces that share few patterns compress far less | [86] | `sre.ts#17:key`, `principal_sre.ts#36:key`, `service_owner.ts#91:key`, `principal_sre.ts#19:key` |
| observability-104 | Tail-based samplers judge each trace on its own and neglect whether the retained set is comprehensive, balanced and consistent, which is a property of the sample rather than of any trace in it | moderate | Microservice tracing. About what a sampler optimises, not about any sampling rate | [87] | `sre.ts#18:key`, `principal_sre.ts#37:key`, `sre.ts#73:key` |
| observability-105 | Network-level tracing that requires no code changes located critical performance anomalies across dozens of companies and cut troubleshooting from hours to minutes, which bounds how much of the instrumentation burden is essential | moderate | Over 71 anomalies across more than 26 companies, with one framework. What it cannot see is application-internal state | [29] | `service_owner.ts#28:key`, `sre.ts#46:key`, `principal_sre.ts#64:key`, `sre.ts#100:key` |
| observability-106 | Automated root-cause analysis over a year of production incidents reaches an accuracy of about 0.77, which is useful for triage and is not a substitute for diagnosis | moderate | One Microsoft service's incident corpus. Accuracy is against the recorded root-cause category, which `-56` says is itself a simplification | [50] | `on_call_developer.ts#44:key`, `on_call_developer.ts#63:key` |
| observability-107 | Few studies address the efficient persistence of log data, and log-analysis techniques are rarely evaluated in a DevOps context, so operational claims made for them rest on thin ground | moderate | A mapping study of 108 papers across machine learning, software engineering and systems venues | [88] | `principal_sre.ts#15:key`, `service_owner.ts#48:key`, `sre.ts#49:key`, `principal_sre.ts#85:key` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-09-08 | L1 | 4 | 44 claims, ungraded; 35 sources |
| 2 | 2026-09-08 | L2 | 2 | all 44 graded; 21 claims added for the two categories pass 1 left unqueried; 19 sources |
| 3 | 2026-09-08 | L3 | 1 | all 66 keyable claims bounded; 2 claims added and 5 sources, both about the gap under `-37` to `-41` |
| 4 | 2026-09-08 | L4 | 0 | mapping pass; 14 questions keyed, 12 uncited by design, 14 uncited by history |
| 5 | 2026-09-08 | L4 | 1 | deepening pass; 14 claims added, 8 of them folklore, 5 sources |
| 6 | 2026-09-08 | L4 | 2 | deepening pass aimed at the three thinnest categories; 16 claims added, 15 sources |
| 7 | 2026-09-08 | L4 | 1 | deepening pass closing the budget; 10 claims added, 9 sources |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `on-call alert fatigue incident response software engineering empirical study`
- `logging practices software developers empirical study log statements quality`
- `distributed tracing microservices observability monitoring empirical study practitioners`
- `service level objectives error budgets reliability targets cloud services empirical evaluation`
- `monitoring metrics storage cost time series cardinality telemetry data volume reduction`
- `postmortem blameless incident review root cause analysis software outages empirical study`
- `software engineers on-call rotation paging burnout workload production support empirical study`
- `practitioner beliefs about monitoring and observability not supported by empirical evidence misconceptions`
- `tail latency percentile user experience web performance measurement field data empirical`
- `anomaly detection alerting thresholds false positives production monitoring empirical evaluation operations`
- `log retention sampling tiering observability data cost reduction production trade-off coverage`

## Open gaps

**The budget is closed.** E18 gates at 84 keyable claims and aims at 96. Seven
passes have produced **98 keyable**: 19 `strong` and 79 `moderate`, against one
`contested` and 8 `folklore` which buy no budget by design. Every category clears
the gate of 14 and five of six reach the aim of 16, with SLOs & Error Budgets one
short. The authoring rounds are unblocked end to end.

**The rate over seven passes:** 44 claims, 21, 2, 0, 14, 16, 10. The zero is the
L4 mapping pass, which runs no queries. After the opening two passes the rate
settles near the seven-a-pass figure E16 measured, and the two aimed deepening
passes beat it because the `## Categories` table told them exactly where to
look.

**The measured rate is falling as expected.** Pass 1 returned 44 claims, pass 2
returned 21, pass 3 returned 2. That is the shape E16 recorded, and it is why the
epic budgets the later tickets at about seven claims a pass rather than at the
opening rate.

**The bank is at 400 and the ledger is fully drawn on.** Every one of the 98
keyable claims now carries at least one question and none carries more than five.
382 questions key a claim and 18 are uncited by design. The ledger was built
before the bank, which is the opposite of the order Testing and architecture ran
in, and the consequence is visible in the spread: no claim went unused and none
was stretched to the ceiling to fill a round.

**Two questions were re-keyed at the end of round 5** rather than declaring
facets on `-13` and `-24`, which each briefly carried six. The epic offers
declaring facets as a rung of its exit ladder, and moving a question to a claim
that fits it better is the cheaper answer when one exists.

**The alert-fatigue gap is now itself a claim, and it is the sharpest thing in
this ledger.** Pass 3 asked directly for software on-call paging research and
found none. What exists is a burnout literature that measures workload,
organisational culture and role clarity: `-66` records that absence and `-67`
records what the software literature does measure. So `-37` through `-41` stay
bounded to clinical decision support and to security operations centres, and any
question keying one has to say where it was measured. **The interesting question
this opens for a player is not what alert fatigue does, it is that nobody has
measured it where they work.**

**Three claims stay awkward on purpose.**

- `-08` is `contested`, because Jiang's Apache replication reversed the original
  C/C++ finding on logs and bug-resolution time. The ecosystem is the boundary
  and neither direction may be keyed as settled.
- `-32` rests on a workshop position paper. Its boundary says to treat the
  reasoning as the evidence and to key no number to it.
- `-04`, `-05` and `-06` are correlational. `-06` exists to block the reading
  that deleting logs would reduce defects, and a question that implies causation
  from any of the three is keying folklore.

**Folklore is harvested: `-68` through `-75`.** Every belief the epic named is
there, and each has a graded finding beside it that corrects it: `-68` against
`-76` and `-78`, `-69` against `-79`, `-70` against `-21` and `-23`, `-72`
against `-56`, `-73` against `-62`, and `-74` against `-80`. That pairing is what
makes a distractor test calibration rather than recall.

**`-80` is the sharpest of them and the easiest to misuse.** A meta-analysis over
23,461 workers finds no evidence that electronic monitoring improves performance
and finds it raises stress. It is about monitoring **people**, not services, and
its boundary says so. It bounds what a dashboard of engineer activity can be
expected to do, and a question that stretches it to service monitoring is keying
the wrong thing.

**What the bank tests with no claim behind it** is still unknown until QUIZ-196
runs. Expect the definitional majority that `frontend`, `security` and
`system_design` each recorded: what a span is, what a histogram is, what a health
check returns.

## Categories

**`claim-budget.mjs` cannot aim this epic yet, and this section is why.** The
script groups claims by the first tag of the *questions each claim keys*. With 14
of 40 questions keyed it reports twelve claims across six categories and says the
ledger is 72 claims short, when the ledger in fact holds more claims than the
report can see. That is not a defect in the script: for a bank authored from its
ledger, as Testing and architecture were, the two views coincide. E18 built the
ledger first, so they do not.

Until the rounds key claims, the aiming comes from here. Each keyable claim is
assigned to the category it belongs to, and the counts are what QUIZ-198 and
QUIZ-199 work against. Folklore claims buy no budget and are listed separately.

| Category | Keyable claims | IDs |
|---|---|---|
| Instrumentation & Signal Design | 19 | `-01` `-02` `-03` `-07` `-09` `-10` `-11` `-12` `-16` `-17` `-18` `-19` `-20` `-25` `-29` `-30` `-49` `-79` `-107` |
| Cardinality & Cost | 16 | `-21` `-22` `-45` `-46` `-47` `-48` `-50` `-51` `-52` `-53` `-54` `-78` `-98` `-99` `-100` `-101` |
| Debuggability & Unknown Unknowns | 16 | `-04` `-05` `-06` `-13` `-14` `-15` `-23` `-24` `-26` `-27` `-28` `-90` `-91` `-102` `-103` `-104` |
| SLOs & Error Budgets | 15 | `-31` `-32` `-33` `-34` `-35` `-36` `-76` `-82` `-83` `-84` `-85` `-86` `-87` `-88` `-89` |
| Alerting & On-Call Load | 16 | `-37` `-38` `-39` `-40` `-41` `-43` `-44` `-66` `-67` `-80` `-92` `-93` `-94` `-95` `-96` `-97` |
| Incident Response & Debugging | 16 | `-42` `-55` `-56` `-57` `-58` `-59` `-60` `-61` `-62` `-63` `-64` `-65` `-77` `-81` `-105` `-106` |

**Folklore, which buys no budget:** `-68` `-69` `-70` `-71` `-72` `-73` `-74`
`-75`. **Contested, which may not key:** `-08`.

**The gate is cleared everywhere and the aim in five of six.** Every category
holds at least 14, which is the gate, and five hold 16, which is the aim. SLOs &
Error Budgets holds 15. The aim is reported rather than enforced, so one claim
short is recorded here rather than treated as a blocker: 97 keyable claims
against a bank gate of 84 and a bank aim of 96.

## Uncited by design

Eighteen of the forty. Each asks what a thing is, or turns on a mechanism that
follows by definition, and neither has an empirical claim behind it. Vocabulary
is the honest exception the rung allows.

**Six arrived here in QUIZ-208**, moved out of the by-history list below after a
question-by-question read found them definitional rather than in debt.

- `on_call_developer.ts#1` — monitoring against observability is the distinction the bank opens with, and it is a definition rather than a finding
- `on_call_developer.ts#5` — what a trace is, which is vocabulary
- `on_call_developer.ts#7` — what a counter measures, which is vocabulary
- `on_call_developer.ts#9` — what a correlation id is for, which is vocabulary
- `service_owner.ts#2` — the difference between an SLI and an SLO, which is vocabulary
- `service_owner.ts#4` — what an error budget gives a team, which is vocabulary
- `service_owner.ts#6` — what a histogram does that a gauge cannot, which is vocabulary
- `sre.ts#1` — the four golden signals are a named list, not a finding
- `sre.ts#2` — tail amplification under fan-out is arithmetic, not an empirical result
- `sre.ts#5` — what an exemplar links a metric to, which is vocabulary
- `sre.ts#10` — clock skew between two hosts is a distributed-systems fact, not a practice finding
- `principal_sre.ts#1` — observability as a control-theory property of a system is the definition, not a finding
- `on_call_developer.ts#3` — what structured logging is for, which defines the format
- `on_call_developer.ts#4` — that an average hides a tail is arithmetic, not a finding
- `on_call_developer.ts#10` — liveness against readiness, which is vocabulary
- `sre.ts#3` — what burn-rate alerting is, which defines the technique
- `sre.ts#9` — that pre-aggregation destroys correlations follows from aggregating
- `principal_sre.ts#3` — how one shared dependency check fails a whole fleet at once

## Uncited by history

**Empty, and closed by QUIZ-208 on 2026-09-08.** Fourteen of the founding forty
were recorded here as debt: each asserted something checkable that no claim
supported, because they were authored for QUIZ-127 before this ledger existed.

They resolved two ways. **Eight now key a claim** that the E18 research passes
produced and their authors did not have: `on_call_developer.ts#2` to `-01`,
`service_owner.ts#3` to `-39`, `service_owner.ts#9` to `-79`,
`service_owner.ts#10` to `-76`, `sre.ts#6` to `-98`, `principal_sre.ts#5` to
`-55`, `principal_sre.ts#7` to `-77`, and `principal_sre.ts#9` to `-32`. **Six
moved to the design list above**, because a read found them definitional.

**The heading stays rather than being deleted.** The distinction it draws is what
stopped fourteen questions being laundered into the design list, and the next
area converted in this order, ledger before bank, will need it again.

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
55. [Burnout in software engineering: A systematic mapping study](https://consensus.app/papers/details/994231649900516c86020cd80bf9bcac/) (Tulili et al., 2022, Information and Software Technology)
56. [The well-being of software engineers: a systematic literature review and a theory](https://consensus.app/papers/details/75ab081b54025f349177fb31907f0eae/) (Godliauskas et al., 2024, Empirical Software Engineering)
57. [Occupational burnout in information technology workers](https://consensus.app/papers/details/41f351eae1035131b4a5bcb20d688bed/) (Garcia Colato et al., 2026, Frontiers in Public Health)
58. [A Model for Understanding and Reducing Developer Burnout](https://consensus.app/papers/details/5e223bc6ae3e58d995c024d8d96cbe7c/) (Trinkenreich et al., 2023, ICSE-SEIP)
59. [Predicting Attrition among Software Professionals: Antecedents and Consequences of Burnout and Engagement](https://consensus.app/papers/details/0ba3b555c78054b8a875c4dc5a87f398/) (Trinkenreich et al., 2024, ACM TOSEM)
60. [Cloud applications monitoring: An industrial study](https://consensus.app/papers/details/9d748503958d573699e45b2e769e1fd4/) (Tamburri et al., 2020, Information and Software Technology)
61. [Informed and Assessable Observability Design Decisions in Cloud-Native Microservice Applications](https://consensus.app/papers/details/885795bb084b5d30806d52e3b67df843/) (Borges et al., 2024, IEEE ICSA)
62. [OXN - Automated Observability Assessments for Cloud-Native Applications](https://consensus.app/papers/details/eea84c2528e053ecbe37cf00302d7e70/) (Borges et al., 2024, IEEE ICSA-C)
63. [A meta-analysis of the effects of electronic performance monitoring on work outcomes](https://consensus.app/papers/details/c7184ed13f8b5cc9abce0fc8c43f2601/) (Ravid et al., 2022, Personnel Psychology)
64. [What disconnects Practitioner Belief and Empirical Evidence?](https://consensus.app/papers/details/0fff9119ebe05cc18b85ffbe21276125/) (Shrikanth et al., 2020, ICSE Companion)
65. [The Queuing-First Approach for Tail Management of Interactive Services](https://consensus.app/papers/details/fd065e45813051f99ea88d88d1034b3c/) (Mirhosseini et al., 2019, IEEE Micro)
66. [Tales of the Tail: Hardware, OS, and Application-level Sources of Tail Latency](https://consensus.app/papers/details/73be95220b335fdc935bd6a862e24a52/) (Li et al., 2014, ACM SoCC)
67. [Tailbench: a benchmark suite and evaluation methodology for latency-critical applications](https://consensus.app/papers/details/c574cf5763b8535f95c791b81465f08d/) (Kasture et al., 2016, IEEE IISWC)
68. [Treadmill: Attributing the Source of Tail Latency through Precise Load Testing and Statistical Inference](https://consensus.app/papers/details/f5c202c289e4576a8b4e7cde48fb2757/) (Zhang et al., 2016, ACM/IEEE ISCA)
69. [Measuring the Quality of Experience of Web users](https://consensus.app/papers/details/e1c4363280af591b8d03082fc2620a9d/) (Bocchi et al., 2016)
70. [Beyond First Impressions: Estimating Quality of Experience for Interactive Web Applications](https://consensus.app/papers/details/d1d8d5e60bb75dc89f7265aacd05fea0/) (Jahromi et al., 2020, IEEE Access)
71. [A Study of Java Microbenchmark Tail Latencies](https://consensus.app/papers/details/1e44418b1ea95648abff04dfc1bb7f41/) (He et al., 2023, ICPE Companion)
72. [Amdahl's law for tail latency](https://consensus.app/papers/details/b958fbe1a50c5094b81c95c2507080ed/) (Delimitrou et al., 2018, Communications of the ACM)
73. [Alarm-Budgeted Event-Level Evaluation Of ICS Anomaly Detection: Lessons From SWaT And WADI](https://consensus.app/papers/details/f8ee040738bc5dacbc44b118f0462aef/) (Heydari et al., 2026, IEEE Access)
74. [Unified Reproduction and Event-Level Evaluation of Industrial Multivariate Time-Series Anomaly Detection Methods](https://consensus.app/papers/details/7ee19796f1f450d48f385ed7ccf6c7cd/) (Yu et al., 2026, CNIOT)
75. [A Problem-Oriented Taxonomy of Evaluation Metrics for Time Series Anomaly Detection](https://consensus.app/papers/details/9da9c90db8b655c6998012fcde37581f/) (Yang et al., 2025, ArXiv)
76. [Anomaly Detection in Time Series: A Comprehensive Evaluation](https://consensus.app/papers/details/37fd4988ab1d514b96e42fbe1b56f93c/) (Schmidl et al., 2022, PVLDB)
77. [An Experimental Evaluation of Anomaly Detection in Time Series](https://consensus.app/papers/details/bdc7b0e3761051edb7a34d7202ce0d98/) (Zhang et al., 2023, PVLDB)
78. [From Alert Fatigue to Trusted Insights: A Simple Non-ML Anomaly Detection Experience](https://consensus.app/papers/details/1702fa054d775f56a3f5c78d55244e0b/) (Illouz et al., 2025, ACM SYSTOR)
79. [When Drift Detectors cry Wolf: False Alarm Rates in continuous ML Monitoring](https://consensus.app/papers/details/047aa222c27b5002b157f28346ec73fe/) (Singh, 2026, ArXiv)
80. [LogReducer: Identify and Reduce Log Hotspots in Kernel on the Fly](https://consensus.app/papers/details/0dcf5d9d3be156a5942081b8ba91c6c6/) (Yu et al., 2023, IEEE/ACM ICSE)
81. [Log2: A Cost-Aware Logging Mechanism for Performance Diagnosis](https://consensus.app/papers/details/548fa73105725e7789f11b8d1be0122d/) (Ding et al., 2015)
82. [Self Adjusting Log Observability for Cloud Native Applications](https://consensus.app/papers/details/11eacbb667725c76a0fa5d402eb3b3b9/) (Pathak et al., 2024, IEEE CLOUD)
83. [Demonstration of Dynamic Logging Framework for Cloud Native Environments](https://consensus.app/papers/details/f0e0a27e405a5e2e93ff5d2a283d0de1/) (Pathak et al., 2025, COMSNETS)
84. [Cost-Aware Logging: Measuring the Financial Impact of Excessive Log Retention in Small-Scale Cloud Deployments](https://consensus.app/papers/details/5e332cf486305d0e888f02bfb800cab7/) (Putra, 2026, ArXiv)
85. [UniSage: A Unified and Post-Analysis-Aware Sampling for Microservices](https://consensus.app/papers/details/8c847fb17320589495c2b4a181c7c7e5/) (Zhu et al., 2025, ArXiv)
86. [Mint: Cost-Efficient Tracing with All Requests Collection via Commonality and Variability Analysis](https://consensus.app/papers/details/e409582f2146583cb6f4a7e82d24d31a/) (Huang et al., 2024, ACM ASPLOS)
87. [TracePicker: Optimization-Based Trace Sampling for Microservice-Based Systems](https://consensus.app/papers/details/9b4d54002f1259ddb9466057fcc503d2/) (Xie et al., 2025, Proceedings of the ACM on Software Engineering)
88. [Log-based software monitoring: a systematic mapping study](https://consensus.app/papers/details/e8fdef61beb65b9a9f05ad36f22759bd/) (Cândido et al., 2021, PeerJ Computer Science)
