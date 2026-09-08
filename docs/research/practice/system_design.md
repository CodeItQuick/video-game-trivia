# System Design — Practice Evidence

- **Area:** `system_design`
- **Banks:** `domain/src/system_design_questions/{architect,staff,principal,distinguished}.ts`
- **Maturity:** L4
- **Passes:** 7
- **Last researched:** 2026-09-08

Opened by QUIZ-094, taking up the deferral that
`evidence-based-practice-questions` recorded for this area. All four tiers are in
scope, on the same reasoning `security` and `software_testing` use: every
candidate starts at the entry tier and most never leave it.

**L2 graded every claim, 2026-08-30.** `strong` and `moderate` claims may now key
an answer. `folklore` claims are the beliefs the evidence does not support, and
they exist to supply distractors. `contested` and `folklore` may never be keyed.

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
| system_design-01 | On a single machine, a monolith outperforms an equivalent microservice-based implementation of the same application | moderate | One machine, no replication. Reverses once both are replicated and scaled out, which is `-09` | [2] | `architect.ts#3:key`, `distinguished.ts#11:key`, `principal.ts#29:key`, `principal.ts#65:key`, `architect.ts#85:key` |
| system_design-02 | Vertical scaling is more cost-effective than horizontal scaling for applications that do not have very large concurrent user counts | moderate | Applications below very large concurrent user counts. Untested above them | [2] | `architect.ts#2:key`, `distinguished.ts#24:key`, `architect.ts#44:key`, `distinguished.ts#43:key`, `distinguished.ts#80:key` |
| system_design-03 | Scaling out beyond a certain number of instances degrades application performance rather than improving it | moderate | One scaled-out service. The instance count where it turns is workload-specific and is not a fixed number | [2] | `architect.ts#5:key`, `distinguished.ts#25:key`, `principal.ts#44:key`, `principal.ts#62:key`, `distinguished.ts#81:key` |
| system_design-04 | The benefits smaller organisations expect from microservice migration, extrapolated from large-platform case studies, are not supported by the evidence for systems that can still be scaled vertically | moderate | Organisations that can still scale vertically. Says nothing about platforms that cannot | [2][39][40] | `architect.ts#11:key`, `staff.ts#29:key`, `principal.ts#47:key`, `principal.ts#66:key`, `architect.ts#86:key` |
| system_design-05 | Maintainability and scalability are consistently ranked by practitioners as the dominant motivations for migrating to microservices, ahead of performance | strong | What practitioners say motivated them, not what the migration delivered, which is `-06` | [3][44][45][46] | `architect.ts#6:key`, `staff.ts#14:key`, `distinguished.ts#29:key`, `staff.ts#47:key`, `distinguished.ts#65:key` |
| system_design-06 | Scalability and maintainability drive migration to microservices, yet few studies actually assess whether the migration delivered either | moderate | A gap in the literature, not a finding that the migrations failed | [1] | `principal.ts#11:key`, `distinguished.ts#30:key`, `architect.ts#65:key`, `architect.ts#83:key`, `staff.ts#83:key` |
| system_design-07 | The hardest parts of a microservice migration in practice are inter-service communication and database decomposition, not identifying the service boundaries | strong | Teams that completed a decomposition. Silent on teams that abandoned one | [1][7][47] | `architect.ts#10:key`, `staff.ts#15:key`, `principal.ts#30:key`, `architect.ts#49:key`, `distinguished.ts#66:key` |
| system_design-08 | Migration effort and performance cost are already significant at the intermediate step of a modular monolith, before any move to separate services | moderate | One case study of the modular monolith step | [5] | `principal.ts#12:key`, `staff.ts#30:key`, `distinguished.ts#49:key`, `principal.ts#67:key`, `principal.ts#85:key` |
| system_design-09 | A microservice architecture outperforms a monolith once the workload is replicated and scaled out, and is more efficient in memory and CPU use at that point | moderate | Replicated and scaled out. Reverses on a single machine, which is `-01` | [4] | `principal.ts#1:key`, `distinguished.ts#26:key`, `staff.ts#44:key`, `principal.ts#63:key`, `distinguished.ts#82:key` |
| system_design-10 | A replicated microservice deployment reaches a performance ceiling unless the API gateway is replicated too, at which point it becomes the bottleneck | moderate | Holds while the gateway is the one unreplicated component | [4] | `principal.ts#2:key`, `distinguished.ts#27:key`, `architect.ts#45:key`, `principal.ts#64:key`, `principal.ts#100:key` |
| system_design-11 | Microservice deployments consume more CPU and more energy than the equivalent monolith when services are not replicated | moderate | Services not replicated, and workloads held equivalent | [4] | `principal.ts#7:key`, `distinguished.ts#28:key`, `principal.ts#45:key`, `principal.ts#81:key`, `principal.ts#99:key` |
| system_design-12 | Monolith decomposition into microservices remains immature as a practice: standardised metrics, datasets and baselines have not been established, and tool support is thin | strong | The research practice and its tooling, not any one team's migration | [6][9][1] | `principal.ts#10:key`, `staff.ts#16:key`, `principal.ts#31:key`, `staff.ts#50:key`, `distinguished.ts#67:key` |
| system_design-13 | A microservice migration is a long-running organisational change rather than a technical one, and a large share of the work is building supporting infrastructure and changing how software is developed | strong | Large organisational migrations. Not a single service extraction | [8][43][44] | `principal.ts#9:key`, `distinguished.ts#12:key`, `staff.ts#31:key`, `architect.ts#50:key`, `staff.ts#48:key`, `staff.ts#86:key` |
| system_design-14 | Strong consistency in a replicated store costs roughly 10 to 25 percent of throughput compared with eventual consistency in single-region deployments | moderate | Single-region deployments of three-replica NoSQL clusters. A centralised Cassandra cluster costs up to 22 percent [33]. The figure is per product and per workload [50] | [31][32][50] | `architect.ts#4:key`, `staff.ts#17:key`, `principal.ts#33:key`, `staff.ts#52:key`, `distinguished.ts#50:key` |
| system_design-15 | Strong consistency costs far more than that under specific workloads, with reported throughput reductions up to 95 percent and execution times over 20 times slower | moderate | Specific products and workloads: Cassandra reads and Redis writes. Not a general price | [34] | `distinguished.ts#3:key`, `staff.ts#18:key`, `architect.ts#36:key`, `distinguished.ts#32:key`, `distinguished.ts#68:key` |
| system_design-16 | Geographic distribution, not the consistency setting alone, is what makes strong consistency expensive: the same cluster spread across regions showed read and write latency increases of several hundred percent | moderate | Multi-region deployments. The same cluster centralised costs about 22 percent and globally distributed up to 600 percent [33], and which operation suffers differs by product [35] | [33][35] | `principal.ts#5:key`, `staff.ts#19:key`, `principal.ts#34:key`, `staff.ts#51:key`, `distinguished.ts#69:key` |
| system_design-17 | The consistency and latency trade-off applies even when no network partition is occurring, which is the part of the design space the CAP theorem does not describe | strong | Normal operation with no partition. The partition case is `-43` | [36][37][48] | `principal.ts#3:key`, `distinguished.ts#15:key`, `staff.ts#32:key`, `principal.ts#69:key`, `principal.ts#88:key` |
| system_design-18 | Coordinating read and write consistency settings together can minimise latency while still guaranteeing strong consistency, so the cost is a function of configuration rather than a fixed price | moderate | Per-workload tuning with read and write settings coordinated. The floor stays above eventual consistency | [32] | `distinguished.ts#4:key`, `staff.ts#20:key`, `architect.ts#35:key`, `distinguished.ts#33:key`, `distinguished.ts#70:key` |
| system_design-19 | Which database product is chosen changes throughput by an order of magnitude for the same workload, and the highest-throughput product is not the lowest-latency one | moderate | The same workload on the same hardware. The ranking is workload-specific and protocol-specific [50] | [31][50] | `architect.ts#8:key`, `staff.ts#21:key`, `staff.ts#33:key`, `principal.ts#51:key`, `distinguished.ts#71:key` |
| system_design-20 | Consistency requirements are per-operation rather than per-system in practice, and production applications use several levels within one deployment | moderate | Production applications on stores that offer tunable levels | [38] | `principal.ts#4:key`, `staff.ts#22:key`, `architect.ts#34:key`, `principal.ts#52:key`, `distinguished.ts#51:key` |
| system_design-21 | Tightly coupled components cost significantly more to maintain than loosely coupled ones, and a small number of components generate a large proportion of total maintenance cost | strong | Component-level coupling in large codebases. Correlational | [18][19][20] | `architect.ts#7:key`, `principal.ts#20:key`, `distinguished.ts#35:key`, `distinguished.ts#53:key`, `staff.ts#74:key`, `staff.ts#90:key` |
| system_design-22 | The maintenance benefit available from refactoring depends on the shape of the existing architecture, and differs sharply between hierarchical and core-periphery designs | moderate | Hierarchical against core-periphery designs. The benefit is not architecture-independent | [18] | `staff.ts#6:key`, `distinguished.ts#17:key`, `principal.ts#37:key`, `principal.ts#55:key`, `staff.ts#75:key` |
| system_design-23 | Higher architectural complexity is associated with more of a team's effort going to bug fixing rather than to adding features | moderate | Correlational across 1,252 projects and the direction is not established. The effect is amplified only where complexity is already high [51], and code-metric studies contradict one another unless the context and the granularity are fixed [52] | [19][51][52] | `staff.ts#7:key`, `distinguished.ts#18:key`, `staff.ts#36:key`, `staff.ts#55:key`, `distinguished.ts#72:key` |
| system_design-24 | Developer sentiment about being hindered by complexity aligns with measured architectural complexity, so the intuition is real but need not be relied on alone | moderate | Alignment in aggregate, not per developer | [19] | `architect.ts#16:key`, `distinguished.ts#36:key`, `architect.ts#57:key`, `principal.ts#72:key`, `architect.ts#92:key` |
| system_design-25 | A small share of a project's files, when architecturally connected through design flaws, accounts for a large share of its maintenance effort | strong | Files connected through design flaws, not any small share of files | [20][21][18] | `staff.ts#1:key`, `principal.ts#21:key`, `principal.ts#38:key`, `principal.ts#56:key`, `distinguished.ts#73:key` |
| system_design-26 | Most architectural debts accrue interest at a stable linear rate, while a minority accrue at an exponential rate and are the ones worth prioritising | moderate | The minority accruing exponentially is what makes prioritising worth doing | [21] | `staff.ts#2:key`, `principal.ts#26:key`, `staff.ts#40:key`, `principal.ts#59:key`, `architect.ts#96:key`, `staff.ts#96:key` |
| system_design-27 | Architectural technical debt accumulates constantly and unavoidably, and refactoring is typically triggered reactively by a delivery crisis rather than planned | moderate | Industrial multiple-case study. "Unavoidable" is observed rather than proven | [22] | `staff.ts#4:key`, `distinguished.ts#21:key`, `architect.ts#41:key`, `distinguished.ts#39:key`, `distinguished.ts#57:key`, `distinguished.ts#74:key` |
| system_design-28 | Architectural debt is much harder to detect and far more expensive to remediate than code-level debt, because it propagates through architectural dependencies | strong | Against code-level debt. Detection and remediation cost, not remediation success | [23][29][24] | `staff.ts#3:key`, `distinguished.ts#22:key`, `principal.ts#40:key`, `distinguished.ts#58:key`, `architect.ts#98:key`, `staff.ts#97:key` |
| system_design-29 | Microservice architectures are promised loose coupling and are nonetheless notably vulnerable to technical debt, cycling rapidly through accumulation and repayment | moderate | Microservice systems, observed in large industrial cases | [26][25] | `distinguished.ts#10:key`, `distinguished.ts#23:key`, `staff.ts#41:key`, `principal.ts#60:key`, `principal.ts#96:key` |
| system_design-30 | Shared databases and poor API design are the architectural debts practitioners most often report in microservice systems, and both create coupling between teams | moderate | What practitioners report most often, not what costs most | [25] | `principal.ts#6:key`, `architect.ts#55:key`, `architect.ts#72:key`, `architect.ts#90:key`, `staff.ts#91:key` |
| system_design-31 | Misalignment between architectural structure and organisational structure worsens technical debt accumulation in microservice systems | moderate | Microservice systems where structure and organisation were compared | [26] | `staff.ts#8:key`, `distinguished.ts#19:key`, `architect.ts#37:key`, `principal.ts#57:key`, `distinguished.ts#56:key` |
| system_design-32 | Technical debt measurably reduces the reliability of enterprise systems over a multi-year lifecycle | moderate | Multi-year enterprise lifecycles | [27] | `distinguished.ts#5:key`, `architect.ts#42:key`, `principal.ts#61:key`, `distinguished.ts#60:key`, `principal.ts#75:key`, |
| system_design-33 | Modular maintenance is markedly more effective than architectural maintenance at reducing failures caused by local errors, while increasing failures arising from the underlying platform | moderate | Modular against architectural maintenance. The shift is in which failures occur, not in fewer failures | [27] | `distinguished.ts#6:key`, `architect.ts#38:key`, `principal.ts#58:key`, `principal.ts#73:key`, `architect.ts#93:key` |
| system_design-34 | Files carrying architectural smells co-change more frequently than clean files, and the effect strengthens as the files grow larger | moderate | Files carrying smells. The effect strengthens with size, so size is a confound | [28] | `staff.ts#5:key`, `distinguished.ts#20:key`, `staff.ts#37:key`, `staff.ts#56:key`, `staff.ts#76:key` |
| system_design-35 | Repaying architectural debt improves quality in the short term while increasing dependency centralisation, so the architecture can become more complex after the repayment | moderate | A short-term quality gain. Centralisation is the longer-term cost | [29] | `staff.ts#9:key`, `architect.ts#39:key`, `distinguished.ts#40:key`, `principal.ts#76:key`, `principal.ts#93:key` |
| system_design-36 | Rapid evolution, frequent change, and lack of developer awareness are the most commonly reported causes of architectural degradation in open-source systems | strong | Open-source systems | [11] | `staff.ts#10:key`, `architect.ts#43:key`, `architect.ts#77:key`, `architect.ts#95:key`, `staff.ts#95:key` |
| system_design-37 | Architecture evaluation is among the more mature sub-areas of software architecture research, while most empirical work in the field is case-study based rather than experimental | moderate | The research field, not any one evaluation | [13][17] | `distinguished.ts#9:key`, `architect.ts#40:key`, `architect.ts#73:key`, `architect.ts#91:key`, `staff.ts#92:key` |
| system_design-38 | Domain-Driven Design is reported to improve systems and is widely applied to microservice decomposition, but a substantial share of the studies reporting this lack empirical evaluation | moderate | Studies reporting improvement. The empirical thinness is the boundary | [12] | `distinguished.ts#8:key`, `architect.ts#29:key`, `principal.ts#48:key`, `principal.ts#68:key`, `principal.ts#86:key` |
| system_design-39 | Microservice systems built in industry vary widely in the practices they adopt and the benefits they achieve, differing markedly from what the literature advocates | moderate | Industry systems surveyed. The variation is itself the finding | [39][42] | `staff.ts#11:key`, `principal.ts#32:key`, `distinguished.ts#47:key`, `staff.ts#65:key`, `distinguished.ts#86:key` |
| system_design-40 | Most industrial microservice systems do not exhibit the technological diversity commonly expected of the style, and very few teams strictly follow the principle that the team which builds a service also runs it | moderate | Observed industrial systems, not what the style permits | [40] | `architect.ts#9:key`, `architect.ts#30:key`, `principal.ts#49:key`, `staff.ts#66:key`, `staff.ts#85:key` |
| system_design-41 | Mature microservice teams deliberately deviate from standard decomposition advice, splitting services by resource consumption and intended deployment infrastructure rather than by business capability | moderate | Mature teams. Not advice for a first migration | [41] | `principal.ts#8:key`, `distinguished.ts#13:key`, `staff.ts#49:key`, `staff.ts#67:key`, `distinguished.ts#84:key` |
| system_design-42 | Teams that succeeded with microservices identify robust shared infrastructure established early in development as a main contributing factor | moderate | Teams that succeeded, so survivorship applies | [41] | `distinguished.ts#7:key`, `distinguished.ts#14:key`, `architect.ts#31:key`, `principal.ts#50:key` |
| system_design-43 | The CAP theorem constrains a system only while a partition is occurring, and imposes no restriction on its capabilities during normal operation | strong | While a partition is occurring, and nothing else | [36][49] | `architect.ts#1:key`, `principal.ts#35:key`, `principal.ts#53:key`, `principal.ts#70:key`, `distinguished.ts#88:key` |
| system_design-44 | By handling partitions explicitly, a designer can trade off all three CAP properties rather than surrendering one of them outright | strong | Designers who handle partitions explicitly | [49] | `distinguished.ts#1:key`, `distinguished.ts#16:key`, `staff.ts#34:key`, `principal.ts#71:key` |
| system_design-45 | CAP's definitions are ambiguous and its formalisation contested enough that its usefulness as a practical reasoning tool is disputed | moderate | A critique of the formalisation, not of the trade-off | [48] | `distinguished.ts#2:key`, `architect.ts#33:key`, `principal.ts#54:key`, `staff.ts#69:key`, `staff.ts#88:key` |
| system_design-46 | The relationship between DevOps adoption and microservice adoption is weaker in observed teams than the literature describes | moderate | Observed teams. Weaker than the literature describes, not absent | [43] | `staff.ts#12:key`, `architect.ts#32:key`, `architect.ts#66:key`, `architect.ts#84:key`, `staff.ts#84:key` |
| system_design-47 | A distributed system must give up one of consistency, availability or partition tolerance | folklore | — |  | `architect.ts#1:distractor`, `principal.ts#3:distractor`, `distinguished.ts#1:distractor` |
| system_design-48 | Migrating a system to microservices makes it faster | folklore | — |  | `architect.ts#3:distractor`, `architect.ts#12:distractor` |
| system_design-49 | Microservices let each team choose its own language and database, and teams do | folklore | — |  | `architect.ts#9:distractor`, `architect.ts#30:distractor` |
| system_design-50 | Splitting a monolith along business capabilities is what successful teams do | folklore | — |  | `principal.ts#8:distractor`, `distinguished.ts#13:distractor` |
| system_design-51 | Loose coupling means a microservice system avoids architectural technical debt | folklore | — |  | `principal.ts#6:distractor`, `staff.ts#3:distractor` |
| system_design-52 | Horizontal scaling is the cost-effective way to add capacity | folklore | — |  | `architect.ts#2:distractor`, `distinguished.ts#24:distractor` |
| system_design-53 | Applying a design pattern improves the quality of the code it touches | folklore | — |  | `architect.ts#17:distractor`, `principal.ts#39:distractor` |
| system_design-54 | Design patterns in practice impact several quality attributes negatively during maintenance and evolution, against the belief that they improve quality | moderate | Measured on quality attributes in maintenance and evolution, not on the design problem the pattern solves | [53] | `architect.ts#17:key`, `principal.ts#39:key`, `architect.ts#74:key`, `principal.ts#91:key` |
| system_design-55 | Whether a pattern helps depends on which pattern it is and on whether the developer already knows it: Decorator beats the simpler solution given prior knowledge, while Abstract Factory is mostly equivalent to it | moderate | Two patterns, across five universities and twelve companies. Prior knowledge of the pattern is the moderator, not experience in general | [54] | `architect.ts#18:key`, `staff.ts#38:key`, `staff.ts#57:key`, `staff.ts#72:key`, `principal.ts#92:key`, `staff.ts#93:key` |
| system_design-56 | A systematic mapping of the 23 catalogued patterns found no firm support for any of the claims made for patterns in general, with only qualitative support for their use as a maintenance framework | strong | The literature up to 2009, and only eleven formal experiments existed to review | [55] | `principal.ts#17:key`, `distinguished.ts#37:key`, `distinguished.ts#54:key`, `staff.ts#73:key`, `staff.ts#94:key` |
| system_design-57 | Defect rates differ sharply between patterns in industrial code, ranging from 63 to 154 percent of the average rate | moderate | One 500,000-line commercial C++ product over three years. The ranking is per pattern, not per project | [56] | `principal.ts#18:key`, `architect.ts#56:key`, `architect.ts#75:key`, `principal.ts#90:key` |
| system_design-58 | Classes that follow a design pattern are more stable and change less often | folklore | — |  | `principal.ts#19:distractor`, `distinguished.ts#38:distractor` |
| system_design-59 | Classes participating in design patterns are among the most change-prone in a system, and the relationship holds after accounting for class size | moderate | One industrial system over 39 versions. Change-proneness, not defect-proneness | [57] | `principal.ts#19:key`, `distinguished.ts#38:key`, `architect.ts#76:key`, `distinguished.ts#91:key`, `distinguished.ts#90:key` |
| system_design-60 | Service-based patterns showed no decisive positive effect on evolvability in a controlled experiment, improving coupling metrics while worsening size and granularity | moderate | Inexperienced developers on a service-based web shop. The authors expect the effect to appear only with more experience or a larger system | [58] | `staff.ts#13:key`, `architect.ts#47:key`, `architect.ts#67:key`, `principal.ts#83:key`, `distinguished.ts#83:key` |
| system_design-61 | A technical debt tool tells you how much debt the system actually has | folklore | — |  | `architect.ts#20:distractor`, `principal.ts#41:distractor` |
| system_design-62 | Measured technical debt and self-admitted technical debt differ significantly in amount, so a tool reading alone misstates what a system owes | moderate | Fourteen production-grade products. Tools are strong on low-level rule violations and weak on higher-level design decisions | [59] | `architect.ts#20:key`, `principal.ts#41:key`, `distinguished.ts#59:key`, `principal.ts#77:key`, `distinguished.ts#76:key` |
| system_design-63 | Architectural decisions are the most important source of technical debt, and practitioners report that existing tools do not help manage the details | strong | Survey of 1,831 practitioners on long-lived software-intensive projects in three large organisations | [60][23] | `architect.ts#21:key`, `staff.ts#42:key`, `principal.ts#94:key` |
| system_design-64 | About 36 percent of development time is estimated to be wasted on technical debt interest, and the largest share of that goes on understanding and measuring the debt rather than repaying it | moderate | Self-estimated by 258 survey respondents and 32 interviewees. The figure is a practitioner estimate, not a measurement | [61] | `architect.ts#22:key`, `distinguished.ts#41:key`, `architect.ts#61:key`, `principal.ts#78:key`, `distinguished.ts#92:key` |
| system_design-65 | Existing debt raises the propensity of developers to introduce new debt: working in a high-debt system makes them more likely to reimplement rather than reuse and to introduce new smells | moderate | Controlled experiment with 29 developers extending existing systems. Broken windows, demonstrated causally rather than correlationally | [62] | `architect.ts#23:key`, `principal.ts#42:key`, `architect.ts#79:key`, `architect.ts#97:key` |
| system_design-66 | Developers agree on what causes technical debt | folklore | — |  | `architect.ts#24:distractor`, `architect.ts#58:distractor` |
| system_design-67 | What a practitioner names as the causes and effects of technical debt depends on their experience level, and a team of uniform experience is worse at managing it | moderate | Survey of 227 practitioners. Experienced developers name human factors as causes, less experienced ones name technical issues | [63] | `architect.ts#24:key`, `architect.ts#58:key`, `staff.ts#59:key`, `architect.ts#78:key`, `principal.ts#95:key`, `distinguished.ts#96:key` |
| system_design-68 | Scaling out carries much lower overhead than scaling up, while scaling up is the more cost-effective way to sustain a heavier sustained workload | moderate | Five benchmarks on one IaaS platform. The crossover is set by workload pattern and utilisation rate, not by instance count | [64] | `architect.ts#26:key`, `distinguished.ts#44:key`, `distinguished.ts#61:key`, `principal.ts#82:key`, `distinguished.ts#97:key` |
| system_design-69 | Turning on autoscaling raises how well a system uses the resources it pays for | folklore | — |  | `architect.ts#27:distractor`, `architect.ts#62:distractor` |
| system_design-70 | Autoscaling tends to over-provision, and can leave a lower resource utilisation rate than a fixed scale-out or scale-up strategy | moderate | Benchmarked autoscalers on IaaS. Says nothing about whether the over-provision was worth its availability | [64] | `architect.ts#27:key`, `architect.ts#62:key`, `architect.ts#81:key`, `architect.ts#99:key` |
| system_design-71 | Serverless autoscaling spends the equivalent of 10 to 40 percent of request-handling CPU cycles on instance churn, and allocates 2 to 10 times more memory than is actively used | moderate | Replayed real workloads on a system approximating AWS Lambda and Google Cloud Run | [65] | `principal.ts#27:key`, `staff.ts#45:key`, `staff.ts#63:key`, `staff.ts#80:key` |
| system_design-72 | Reducing that serverless scaling overhead degrades performance in current systems, so it is a trade rather than waste | moderate | Current control-plane designs. The authors read it as a call for new policies rather than a fixed law | [65] | `principal.ts#28:key`, `architect.ts#63:key`, `architect.ts#82:key`, `architect.ts#100:key`, `staff.ts#99:key` |
| system_design-73 | The style of a scaling policy, centralised against decentralised, is what decides the performance it delivers | folklore | — |  | `staff.ts#23:distractor`, `staff.ts#62:distractor` |
| system_design-74 | Three scaling policies of different styles all improved performance with no significant difference between them; the trade-offs appeared in cost, efficiency and complexity instead | moderate | One representative case study evaluated by simulation, not by deployment | [66] | `staff.ts#23:key`, `staff.ts#62:key`, `staff.ts#82:key` |
| system_design-75 | Horizontal autoscaling is more susceptible than vertical to transient metric anomalies, and infrastructure faults bias autoscalers into systematic over- or under-provisioning | moderate | Controlled fault-injection simulation. Storage faults cost the most, routing anomalies bias towards under-provisioning | [67] | `staff.ts#24:key`, `principal.ts#46:key`, `distinguished.ts#62:key`, `staff.ts#81:key`, `staff.ts#98:key` |
| system_design-76 | The autoscalers offered by the three major cloud providers are outperformed in most cases by control-theoretic and queueing-theoretic alternatives on the trade-off between SLA violations and resource use | moderate | Synthetic and real workloads, in simulation and in cloud deployments. "Most cases" rather than all | [68] | `staff.ts#25:key`, `distinguished.ts#45:key`, `principal.ts#79:key`, `distinguished.ts#98:key` |
| system_design-77 | Replacing a CPU-threshold autoscaler with multi-objective optimisation of cost against availability yielded one to two more nines of availability and 6 to 18 percent lower cost | moderate | Two open-source microservice applications. The gap is against the default CPU-based autoscaler, not against a tuned one | [69] | `staff.ts#26:key`, `distinguished.ts#46:key`, `staff.ts#64:key`, `principal.ts#97:key` |
| system_design-78 | A database that documents an isolation level provides it | folklore | — |  | `architect.ts#13:distractor`, `principal.ts#36:distractor` |
| system_design-79 | Many production databases do not provide the isolation guarantees they claim, and every checker built to look has found violations in databases that advertise the level | strong | Databases examined by isolation checkers, which are the ones people suspected. Absence of a found anomaly is not proof of correctness | [73][74][78] | `architect.ts#13:key`, `principal.ts#36:key`, `architect.ts#54:key`, `staff.ts#53:key`, `distinguished.ts#87:key` |
| system_design-80 | A black-box checker found 48 unique isolation anomalies across five widely used relational databases and all of their supported isolation levels | moderate | MySQL, PostgreSQL, MariaDB, CockroachDB and TiDB, under generated workloads rather than production ones | [74] | `architect.ts#14:key`, `architect.ts#51:key`, `architect.ts#69:key`, `architect.ts#87:key`, `principal.ts#87:key` |
| system_design-81 | A weaker isolation level does not always mean more integrity violations: in part of the configuration space snapshot isolation produces more of them than multi-version read committed | moderate | A microbenchmark, in an identified region of the configuration space set by multiprogramming level and contention. It is an inversion, not a reversal everywhere | [75] | `architect.ts#15:key`, `staff.ts#35:key`, `staff.ts#54:key`, `staff.ts#70:key`, `staff.ts#89:key` |
| system_design-82 | For a fixed set of transaction programs, read committed can give the same guarantees as serializability, so the level a workload needs is a property of the workload rather than of the database | moderate | Transaction programs known in advance, as in TPC-C. Robustness must be tested, not assumed | [76] | `principal.ts#14:key`, `distinguished.ts#34:key`, `distinguished.ts#52:key`, `staff.ts#71:key` |
| system_design-83 | The number of consistency anomalies an application actually experiences depends on its transaction mix, and introducing one new transaction type can change that number dramatically | moderate | Multi-tier applications running at read committed or above, measured at runtime | [77] | `principal.ts#15:key`, `architect.ts#52:key`, `architect.ts#70:key`, `architect.ts#88:key`, `principal.ts#89:key` |
| system_design-84 | A newly published autoscaling policy is seldom compared against the state of the art, and relative performance differs by workload, so a policy's reported advantage does not transfer | moderate | Workflow workloads across seven policies. The criticism is of the evaluation practice as much as of the policies | [70] | `staff.ts#27:key`, `staff.ts#46:key`, `distinguished.ts#63:key`, `distinguished.ts#78:key`, `principal.ts#98:key`, `distinguished.ts#99:key` |
| system_design-85 | Cloud providers charge materially different amounts for configurations that meet equivalent SLAs, so the cost of an SLA is a function of contract type, instance type and scaling parameters rather than of the SLA itself | moderate | Modelled and validated against a real testbed at 95 percent confidence | [71] | `architect.ts#28:key`, `architect.ts#64:key`, `principal.ts#80:key`, `staff.ts#100:key`, `distinguished.ts#100:key` |
| system_design-86 | Releasing a surplus instance immediately wastes the rest of its billing period, and quarantining it until that period ends cut rental cost by about 7 percent | moderate | Simulation of web application autoscaling under per-period billing. The gain depends on the billing granularity | [72] | `staff.ts#28:key`, `architect.ts#46:key`, `distinguished.ts#64:key`, `distinguished.ts#79:key` |
| system_design-87 | Distinguishing repeatable read from serializable requires checking predicate operations, which most isolation checkers cannot do, so a database can pass a check and still be wrong at that boundary | moderate | The state of checking tools rather than of databases. Predicate operations are common in real workloads | [79] | `principal.ts#16:key`, `architect.ts#53:key`, `architect.ts#71:key`, `architect.ts#89:key` |
| system_design-88 | Microservice adoption showed no statistically significant effect on velocity: projects built with microservices from the start delivered features and fixes no faster than comparable monolithic ones | moderate | A retrospective cohort study of GitHub projects, which is a design chosen to assess causality. Velocity only, not the qualities migration is usually sold on | [80] | `architect.ts#12:key`, `distinguished.ts#31:key`, `distinguished.ts#48:key`, `staff.ts#68:key`, `distinguished.ts#85:key` |
| system_design-89 | Decoupling services improves modularity and maintenance while significantly increasing inter-process and cross-machine communication overhead, which costs performance and scalability | moderate | One application deployed at several granularities across one and two virtual machines. The overhead scales with how chatty the split is | [81] | `principal.ts#13:key`, `architect.ts#48:key`, `architect.ts#68:key`, `principal.ts#84:key`, `staff.ts#87:key` |
| system_design-90 | The recommended one-service-per-team arrangement is rare in practice, and the organisational coupling that results is caused mainly by the leaders and major contributors who work across several services | moderate | 38 open-source microservice projects. Contribution coupling, which is visible in commits rather than in the code structure | [82] | `architect.ts#19:key`, `staff.ts#39:key`, `staff.ts#58:key`, `principal.ts#74:key`, `distinguished.ts#89:key` |
| system_design-91 | Architectural smells have measurable consequences rather than aesthetic ones: their instances line up with reported issues and with commits that demand more maintenance effort | moderate | 421 versions of eight open-source systems, using automatically detected smells. Association with issue reports, not proof of cause | [83] | `architect.ts#25:key`, `architect.ts#59:key`, `architect.ts#80:key`, `distinguished.ts#75:key`, `architect.ts#94:key` |
| system_design-92 | Architectural decay can be forecast: models built from structural and semantic architectural views predict which elements will decay before the decay occurs, including sudden decay in a module | moderate | 38 versions of five systems. Prediction of low architectural quality, which is a proxy for decay rather than decay itself | [84] | `principal.ts#22:key`, `principal.ts#43:key`, `staff.ts#60:key`, `staff.ts#78:key`, `distinguished.ts#94:key` |
| system_design-93 | System atrophy stunts a system's evolution, makes it more bug-prone and disengages its developers, and it also makes new systems harder to introduce alongside it | moderate | 1,300 systems over 19 million changes and 25 years. An econometric study of open-source code | [85] | `principal.ts#23:key`, `distinguished.ts#42:key`, `distinguished.ts#77:key`, `distinguished.ts#93:key` |
| system_design-94 | Small increments of modularity as a system evolves are a powerful antidote to atrophy, but the antidote loses potency as the system ages, so architectural improvement slows atrophy without stopping it | moderate | The same 25-year corpus. The authors' conclusion is that organisations must plan to retire systems rather than expect to maintain them indefinitely | [85] | `principal.ts#24:key`, `architect.ts#60:key`, `staff.ts#61:key`, `staff.ts#79:key`, `distinguished.ts#95:key` |
| system_design-95 | Refactoring the architecture of an aging system will arrest its decay | folklore | — |  | `principal.ts#24:distractor`, `staff.ts#61:distractor` |
| system_design-96 | Erosion symptoms surface in code review discussions, and most reviews that identify one lead to its removal, though the share of review comments that discuss erosion is small | moderate | Two OpenStack projects, 21,274 comments checked by hand. Architectural violation, duplicate functionality and cyclic dependency were the symptoms found most | [86] | `principal.ts#25:key`, `staff.ts#43:key`, `distinguished.ts#55:key`, `staff.ts#77:key` |

## Research log

| Pass | Date | Level reached | Queries | Added |
|---|---|---|---|---|
| 1 | 2026-08-30 | L1 | 4 | 38 claims, ungraded |
| 2 | 2026-08-30 | L2 | 2 | all 38 graded; 14 claims added, 8 findings and 6 folklore |
| 3 | 2026-09-08 | L3 | 2 | all 46 keyable claims bounded; 3 sources added, no claims added |
| 4 | 2026-09-08 | L4 | 0 | mapping pass; 6 uncovered claims named, 0 uncited questions, `## Uncited by design` opened |
| 5 | 2026-09-08 | L4 | 2 | deepening pass; 15 claims added, 4 of them folklore, 11 sources |
| 6 | 2026-09-08 | L4 | 2 | deepening pass aimed at Scaling and Consistency; 20 claims added, 3 of them folklore, 16 sources |
| 7 | 2026-09-08 | L4 | 2 | deepening pass closing the budget; 9 claims added, 1 of them folklore, 7 sources |

### Queries already run

Verbatim, so a later pass can target what these did not reach.

- `microservices migration outcomes empirical study monolith`
- `software architecture practices outcomes systematic literature review`
- `architectural technical debt coupling maintenance empirical study`
- `distributed database consistency model performance trade-off empirical evaluation`
- `microservices expected benefits not realized practitioner perceptions evidence`
- `CAP theorem misinterpretation distributed systems availability consistency`
- `consistency level throughput cost moderating factors workload geographic distribution replication`
- `architectural complexity maintenance effort moderating factors project size context`
- `technical debt developer perception mismatch measured impact empirical evidence`
- `design patterns architecture practitioner beliefs contradicted empirical evidence maintainability`
- `autoscaling elasticity resource cost empirical evaluation cloud application scaling policies`
- `transaction isolation level performance empirical evaluation database anomalies`
- `microservice granularity service size empirical evaluation coupling maintenance`
- `architecture erosion drift long-lived systems empirical study prevention`

## Open gaps

**The rung is at the top and the ledger is thin.** L3 bounded all 46 keyable
claims on 2026-09-08 and L4 mapped the bank the same day. What comes next are
deepening passes, which is the mode `evidence-based-practice-questions` defines
for an area already at L4. QUIZ-181 harvests folklore, QUIZ-182 and QUIZ-189 buy
keyable claims.

**The budget is closed.** E17 takes this bank to 400 questions across five
categories. At the ceiling of five questions a claim, that is 16 keyable claims
a category and 80 for the bank. The ledger held 46 keyable claims on the morning
of 2026-09-08 and holds 82 after three deepening passes. Every category clears
its share:

| Category | Keyable claims | Share needed |
|---|---|---|
| Decomposition & Service Boundaries | 17 | 16 |
| Architectural Debt Over Time | 17 | 16 |
| Consistency & Its Price | 16 | 16 |
| Coupling & Change Cost | 16 | 16 |
| Scaling & Resource Cost | 16 | 16 |

**What is owed now is questions, not claims.** 42 keyable claims carry no
question and the validator warns about each. Note that `claim-budget.mjs` counts
only claims a question already keys, so it reports far lower than this table
until the authoring catches up.

**Six keyable claims carry no question**: `-04`, `-06`, `-08`, `-24`, `-39` and
`-46`. The validator warns about each. They are the freshest material for the
first authoring round.

**No question is uncited.** All forty key a claim, so `## Uncited by design` is
declared and empty. See that section for why it exists before it is needed.

**The 01-against-09 tension is resolved, not contested.** L1 flagged that a
monolith beating microservices and microservices beating a monolith could not
both be keyed. They can, because the boundary is replication: unreplicated, the
monolith wins on one machine; replicated and scaled out, the microservice version
wins on memory and CPU and reaches optimal performance with fewer replicas.
**Both are keyable only if the question states which regime it is in.** A question
that omits the replication state is asking something the evidence does not
answer, and reviewers should reject it.

**Three claims want the L3 pass most:**

- **system_design-14, 15 and 16** are the same finding at three magnitudes: 10 to
  25 percent, up to 95 percent, and several hundred percent. The boundary is
  workload shape and geographic spread. A calibration question keying any one of
  them without stating the deployment is unanswerable, and the three together are
  the most useful thing in this ledger.
- **system_design-43 and 44** are claims about what CAP *says*, not about
  distributed systems. Key them only where the question asks what the theorem
  constrains. A question asking whether a system "can have all three" is testing
  the folklore, not the theorem.
- **system_design-23** correlates complexity with bug-fixing effort across 1,252
  projects. It is correlational and the direction is not established; do not
  let a question imply that reducing complexity causes feature throughput.

**Folklore stands at ten claims after pass 5**, up from six. The pass that found
the four new ones did not query the subject; it queried the disconnect between
what practitioners believe and what the evidence shows, which returns the belief
and its correction in one result. Design patterns and technical debt tooling both
paid: patterns are believed to improve quality and measurably do not, and a debt
tool is believed to say how much debt a system has when tool readings and
self-admitted debt differ significantly.

**Where folklore is still thin is scaling and consistency.** Those findings
correct vague optimism rather than stated beliefs, so the disconnect query has
less to bite on. `-52` is the only scaling trap and it already carries a
question.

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

## Claim ceilings

How many questions one claim may key, where the default of five is wrong.
QUIZ-165. A claim earns a higher number by naming the distinct beliefs it holds,
not by being important.

- `system_design-27` — 6 — two separate findings: that architectural debt
  accumulates constantly and unavoidably, and that refactoring is triggered
  reactively by a delivery crisis rather than planned
- `system_design-13` — 6 — two findings: that a migration is an organisational
  change rather than a technical one, and that a large share of the work is
  supporting infrastructure and changing how software is developed
- `system_design-21` — 6 — two findings: that tightly coupled components cost more
  to maintain, and that a small number of components generate a large share of the
  total cost
- `system_design-26` — 6 — two findings: that most debts accrue interest linearly,
  and that the exponential minority is what makes prioritising worthwhile
- `system_design-28` — 6 — two findings: that architectural debt is harder to
  detect than code debt, and that it is far more expensive to remediate, with
  dependency propagation as the shared mechanism
- `system_design-55` — 6 — two findings, one per pattern: Decorator beats the
  simpler solution given prior knowledge, and Abstract Factory is mostly equivalent
  to it even then
- `system_design-67` — 6 — two findings: that what a practitioner names as a cause
  depends on their experience, and that a team of uniform experience is worse at
  managing debt as a result
- `system_design-84` — 6 — two findings: that a new policy is seldom compared
  against the state of the art, and that relative performance differs by workload,
  so a reported advantage does not transfer

## Uncited by design

QUIZ-188. A question listed here tests something no finding speaks to, and that
is a decision rather than an oversight. QUIZ-164 fixed the invariant every
authoring ticket quotes: every question keys a `strong` or `moderate` claim,
except one whose subject is listed here.

**The list is empty today, and the section is declared anyway.** All forty
questions in the bank key a claim, because all forty were authored from this
ledger. Declaring the heading is what switches the validator's uncited warning
on, so the first question in E17's authoring rounds that keys nothing is
reported rather than absorbed.

**Expect the list to grow, and to grow honestly.** This ledger states that
roughly two thirds of the architecture subject is definitional: what a CDN is,
what sharding is, what a reverse proxy does. Those are correct questions to ask
an architect and they will never key a claim. Vocabulary is the honest
exception. An unfinished keying is not, and the test of the difference is
whether the ledger could reach the subject with another query.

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
39. [No Free Lunch: Microservice Practices Reconsidered in Industry](https://consensus.app/papers/details/55b81d1c96785c67a97b2a6e2cf6465c/?utm_source=claude_desktop) (Qilin Xiang et al., 2021, ArXiv, DOI: 10.48550/arxiv.2106.07321)
40. [Microservices in Industry: Insights into Technologies, Characteristics, and Software Quality](https://consensus.app/papers/details/2c505837bdfa5642aa78dcd4293eca56/?utm_source=claude_desktop) (J. Bogner et al., 2019, ICSA-C, DOI: 10.1109/icsa-c.2019.00041)
41. [Promises and challenges of microservices: an exploratory study](https://consensus.app/papers/details/35749381f0835197bff71d256a6335cb/?utm_source=claude_desktop) (Yingying Wang et al., 2021, Empirical Software Engineering, DOI: 10.1007/s10664-020-09910-y)
42. [Revisiting the practices and pains of microservice architecture in reality: An industrial inquiry](https://consensus.app/papers/details/fe44ac4c69fd532997652fe5459772f4/?utm_source=claude_desktop) (Xiaoxia Zhou et al., 2022, J. Syst. Softw., DOI: 10.1016/j.jss.2022.111521)
43. [A Cross-Company Ethnographic Study on Software Teams for DevOps and Microservices: Organization, Benefits, and Issues](https://consensus.app/papers/details/05bd03d8efab578f957a21a8625cc6c8/?utm_source=claude_desktop) (Xin Zhou et al., 2022, ICSE-SEIP, DOI: 10.1145/3510457.3513054)
44. [Migrating Towards Microservice Architectures: An Industrial Survey](https://consensus.app/papers/details/9b4e4529708f531697184a9e28ba4daf/?utm_source=claude_desktop) (Paolo Di Francesco et al., 2018, ICSA, DOI: 10.1109/icsa.2018.00012)
45. [Insights on Microservice Architecture Through the Eyes of Industry Practitioners](https://consensus.app/papers/details/a722f92bbf0754978766ee9f1512b18f/?utm_source=claude_desktop) (Vinicius L. Nogueira et al., 2024, ICSME, DOI: 10.1109/icsme58944.2024.00080)
46. [Are we speaking the industry language? The practice and literature of modernizing legacy systems with microservices](https://consensus.app/papers/details/d1578f4382be50e9a74c2d46ce359301/?utm_source=claude_desktop) (T. Colanzi et al., 2021, SBCARS, DOI: 10.1145/3483899.3483904)
47. [Data Management in Microservices: State of the Practice, Challenges, and Research Directions](https://consensus.app/papers/details/0766384e758255edaeae3248774e2f52/?utm_source=claude_desktop) (Rodrigo Laigner et al., 2021, DOI: 10.14778/3484224.3484232)
48. [A Critique of the CAP Theorem](https://consensus.app/papers/details/b6624b9734555996bb3e041a27056e18/?utm_source=claude_desktop) (Martin Kleppmann, 2015, ArXiv, DOI: 10.17863/cam.13083)
49. [CAP twelve years later: How the "rules" have changed](https://consensus.app/papers/details/fb140daceab451c69058083f02a495b8/?utm_source=claude_desktop) (E. Brewer, 2012, Computer, DOI: 10.1109/mc.2012.37)
50. [Dissecting the Performance of Strongly-Consistent Replication Protocols](https://consensus.app/papers/details/9715bd933d395f4681b4bba8029e8a35/?utm_source=claude_desktop) (Ailidani Ailijiang et al., 2019, Proceedings of the 2019 International Conference on Management of Data, DOI: 10.1145/3299869.3319893)
51. [How Much Does Software Complexity Matter for Maintenance Productivity? The Link Between Team Instability and Diversity](https://consensus.app/papers/details/b71747c8b2a856a9b04d83c0d6dbc9de/?utm_source=claude_desktop) (M. Benaroch et al., 2023, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2022.3222119)
52. [Revisiting the debate: Are code metrics useful for measuring maintenance effort?](https://consensus.app/papers/details/48898fadfbed50d58538aff60353a74d/?utm_source=claude_desktop) (Reid Holmes et al., 2022, Empirical Software Engineering, DOI: 10.1007/s10664-022-10193-8)
53. [Do Design Patterns Impact Software Quality Positively?](https://consensus.app/papers/details/78817a591e8d593b830f6ad9fc7d0181/?utm_source=claude_desktop) (F. Khomh et al., 2008, 12th European Conference on Software Maintenance and Reengineering, DOI: 10.1109/csmr.2008.4493325)
54. [A Multi-Site Joint Replication of a Design Patterns Experiment Using Moderator Variables to Generalize across Contexts](https://consensus.app/papers/details/86c0419da622528180d3c7310570c9e4/?utm_source=claude_desktop) (Jonathan L. Krein et al., 2016, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2015.2488625)
55. [What Do We Know about the Effectiveness of Software Design Patterns?](https://consensus.app/papers/details/b4685f3a31ed5b4ba6db7aa6dd08c56a/?utm_source=claude_desktop) (Cheng Zhang et al., 2012, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2011.79)
56. [Defect frequency and design patterns: an empirical study of industrial code](https://consensus.app/papers/details/847c3d6128b9562b80d72bb4c680f7d8/?utm_source=claude_desktop) (Marek Vokác, 2004, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2004.99)
57. [OO design patterns, design structure, and program changes: an industrial case study](https://consensus.app/papers/details/9dbb0194092457bcb5f6b5f5bc682684/?utm_source=claude_desktop) (J. Bieman et al., 2001, IEEE International Conference on Software Maintenance, DOI: 10.1109/icsm.2001.972775)
58. [On the impact of service-oriented patterns on software evolvability: a controlled experiment and metric-based analysis](https://consensus.app/papers/details/afa9e5d187205b679052adaf5fff06d4/?utm_source=claude_desktop) (J. Bogner et al., 2019, PeerJ Computer Science, DOI: 10.7717/peerj-cs.213)
59. [The Gap between the Admitted and the Measured Technical Debt: An Empirical Study](https://consensus.app/papers/details/3042e2f8c38551248f322e11ba2f374b/?utm_source=claude_desktop) (Luka Pavlič et al., 2022, Applied Sciences, DOI: 10.3390/app12157482)
60. [Measure it? Manage it? Ignore it? software practitioners and technical debt](https://consensus.app/papers/details/3d73e375af385cdbb7b1a42245456e68/?utm_source=claude_desktop) (Neil A. Ernst et al., 2015, Proceedings of the 2015 10th Joint Meeting on Foundations of Software Engineering, DOI: 10.1145/2786805.2786848)
61. [The Pricey Bill of Technical Debt: When and by Whom will it be Paid?](https://consensus.app/papers/details/5ec522cbeda85ffc92f2ca82f0ce26aa/?utm_source=claude_desktop) (Terese Besker et al., 2017, IEEE International Conference on Software Maintenance and Evolution, DOI: 10.1109/icsme.2017.42)
62. [The broken windows theory applies to technical debt](https://consensus.app/papers/details/2debf3e378cf58a8a9c2e91fcac0bce8/?utm_source=claude_desktop) (William Levén et al., 2022, Empirical Software Engineering, DOI: 10.1007/s10664-024-10456-6)
63. [How Experience Impacts Practitioners' Perception of Causes and Effects of Technical Debt](https://consensus.app/papers/details/cbb36b4a0e5852158dfefdcac8e95c2b/?utm_source=claude_desktop) (S. Freire et al., 2021, IEEE/ACM 13th International Workshop on Cooperative and Human Aspects of Software Engineering, DOI: 10.1109/chase52884.2021.00011)
64. [Cloud Performance Modeling with Benchmark Evaluation of Elastic Scaling Strategies](https://consensus.app/papers/details/cfa12be51f745bb0b3e121cec271ad0d/?utm_source=claude_desktop) (K. Hwang et al., 2015, IEEE Transactions on Parallel and Distributed Systems, DOI: 10.1109/tpds.2015.2398438)
65. [The High Cost of Keeping Warm: Characterizing Overhead in Serverless Autoscaling Policies](https://consensus.app/papers/details/9194e19300b8502a91780fecaf690f29/?utm_source=claude_desktop) (Leonid Kondrashov et al., 2025, ArXiv, DOI: 10.48550/arxiv.2509.03104)
66. [Architecture-based Evaluation of Scaling Policies for Cloud Applications](https://consensus.app/papers/details/c5fd0bab36355d76b4c76551d6ad0f7d/?utm_source=claude_desktop) (Floriment Klinaku et al., 2021, IEEE International Conference on Autonomic Computing and Self-Organizing Systems, DOI: 10.1109/acsos52086.2021.00035)
67. [Quantifying Autoscaler Vulnerabilities: An Empirical Study of Resource Misallocation Induced by Cloud Infrastructure Faults](https://consensus.app/papers/details/1a689b61687355a6b9d331d8e927d3b1/?utm_source=claude_desktop) (Gijung Park, 2026, ArXiv, DOI: 10.48550/arxiv.2601.04659)
68. [Autoscaling Solutions for Cloud Applications Under Dynamic Workloads](https://consensus.app/papers/details/1a8eb38314f95f0e9f01b53f34c70e71/?utm_source=claude_desktop) (G. Quattrocchi et al., 2024, IEEE Transactions on Services Computing, DOI: 10.1109/tsc.2024.3354062)
69. [Cost-Availability Aware Scaling: Towards Optimal Scaling of Cloud Services](https://consensus.app/papers/details/493984d1705450f88ad79ad64251bfaa/?utm_source=claude_desktop) (André Bento et al., 2023, Journal of Grid Computing, DOI: 10.1007/s10723-023-09718-2)
70. [An Experimental Performance Evaluation of Autoscalers for Complex Workflows](https://consensus.app/papers/details/9c43458513bd5681960a97bac4d1907e/?utm_source=claude_desktop) (A. Ilyushkin et al., 2018, ACM Transactions on Modeling and Performance Evaluation of Computing Systems, DOI: 10.1145/3164537)
71. [Performance-Cost Trade-Off in Auto-Scaling Mechanisms for Cloud Computing](https://consensus.app/papers/details/cab2eb02ca325369926a7cf164bdddfe/?utm_source=claude_desktop) (Iure Fé et al., 2022, Sensors, DOI: 10.3390/s22031221)
72. [Auto-scaling web applications in clouds: A cost-aware approach](https://consensus.app/papers/details/5f39cdab98f358b5a5f31b2277fd2a93/?utm_source=claude_desktop) (M. Aslanpour et al., 2017, Journal of Network and Computer Applications, DOI: 10.1016/j.jnca.2017.07.012)
73. [Elle: Inferring Isolation Anomalies from Experimental Observations](https://consensus.app/papers/details/5d1077ef1c86559391112912fc70a560/?utm_source=claude_desktop) (Kyle Kingsbury et al., 2020, ArXiv, DOI: 10.5555/3430915.3442427)
74. [Detecting Isolation Anomalies in Relational DBMSs](https://consensus.app/papers/details/9eb32b1e594053cfaf03c18eed4c10c5/?utm_source=claude_desktop) (Rui Yang et al., 2025, Proceedings of the ACM on Software Engineering, DOI: 10.1145/3728953)
75. [Quantifying Isolation Anomalies](https://consensus.app/papers/details/f5de29f31e685508878b090b0aaf92eb/?utm_source=claude_desktop) (A. Fekete et al., 2009, Proc. VLDB Endow., DOI: 10.14778/1687627.1687681)
76. [Robustness Against Read Committed: A Free Transactional Lunch](https://consensus.app/papers/details/80021d739dce53a8877bac58c05b184c/?utm_source=claude_desktop) (Brecht Vandevoort et al., 2022, Proceedings of the 41st ACM SIGMOD-SIGACT-SIGAI Symposium on Principles of Database Systems, DOI: 10.1145/3517804.3524162)
77. [Consistency anomalies in multi-tier architectures: automatic detection and prevention](https://consensus.app/papers/details/a91b5248027c5677b63bd4d9ad803997/?utm_source=claude_desktop) (Kamal Zellag et al., 2013, The VLDB Journal, DOI: 10.1007/s00778-013-0318-x)
78. [Efficient Black-box Checking of Snapshot Isolation in Databases](https://consensus.app/papers/details/73126b6256d459558f5ffcaac07edec9/?utm_source=claude_desktop) (Kaile Huang et al., 2023, ArXiv, DOI: 10.48550/arxiv.2301.07313)
79. [Validating Database System Isolation Level Implementations with Version Certificate Recovery](https://consensus.app/papers/details/d839bb744b285e51a7c8c7c2acb1ec11/?utm_source=claude_desktop) (Jack Clark et al., 2024, Proceedings of the Nineteenth European Conference on Computer Systems, DOI: 10.1145/3627703.3650080)
80. [Does microservice adoption impact the velocity? A cohort study](https://consensus.app/papers/details/eca4fbd995bd50da91f2ce7baabe9353/?utm_source=claude_desktop) (Nyyti Saarimäki et al., 2025, Empirical Software Engineering, DOI: 10.1007/s10664-025-10673-7)
81. [Performance Impact of Microservice Granularity Decisions: An Empirical Evaluation Using the Service Weaver Framework](https://consensus.app/papers/details/1ba40f2d7e9550e090987a3bb0e0759c/?utm_source=claude_desktop) (Ricardo César Mendonça Filho et al., 2024, DOI: 10.1007/978-3-031-70797-1_13)
82. [Exploring microservice ownership and organizational coupling in open-source projects: an empirical study](https://consensus.app/papers/details/92d6e8db97c7560c81dc125976df9496/?utm_source=claude_desktop) (Xiaozhou Li et al., 2025, Computing, DOI: 10.1007/s00607-025-01454-7)
83. [An Empirical Study of Architectural Decay in Open-Source Software](https://consensus.app/papers/details/469d929a440d5d269450fc4287d661fa/?utm_source=claude_desktop) (D. Le et al., 2018, IEEE International Conference on Software Architecture, DOI: 10.1109/icsa.2018.00027)
84. [Forecasting Architectural Decay From Evolutionary History](https://consensus.app/papers/details/5cbbc6ebb4b451be9bd3ca2273271e38/?utm_source=claude_desktop) (Joshua Garcia et al., 2022, IEEE Transactions on Software Engineering, DOI: 10.1109/tse.2021.3060068)
85. [Atrophy in Aging Systems: Evidence, Dynamics, and Antidote](https://consensus.app/papers/details/fa4aeb3d83b258a88827cf6397b64d8e/?utm_source=claude_desktop) (A. Tiwana et al., 2023, Information Systems Research, DOI: 10.1287/isre.2023.1218)
86. [Symptoms of Architecture Erosion in Code Reviews: A Study of Two OpenStack Projects](https://consensus.app/papers/details/15def7a6ea685ecea36edf3846676a86/?utm_source=claude_desktop) (Ruiyin Li et al., 2022, IEEE 19th International Conference on Software Architecture, DOI: 10.1109/icsa53651.2022.00011)
