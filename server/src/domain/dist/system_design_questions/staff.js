"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        setup: 'You want to cut maintenance cost and plan to spread refactoring evenly across the codebase.',
        question: 'Where does the cost actually concentrate?',
        a: 'Scattered files',
        b: 'Newest files',
        c: 'Connected files',
        e: 'Untested files',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Hotspot Files'],
        explanation: 'Across seven large open-source projects, the top five architectural debts covered between 8 and 25 ' +
            'percent of each project\'s error-prone files and accounted for between 20 and 61 percent of its maintenance ' +
            'effort. Defective files are rarely isolated; they are architecturally connected, and the flawed structure ' +
            'propagates the problem. Spreading effort evenly spends most of it where there is nothing to recover.'
    },
    {
        setup: 'You have twenty architectural debts and can only pay down a handful this year.',
        question: 'Which ones deserve priority?',
        a: 'The oldest ones',
        b: 'The largest ones',
        c: 'The accelerating ones',
        e: 'The cheapest ones',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Debt Interest'],
        explanation: 'Modelling maintenance cost over successive releases, most architectural debts fit a linear regression, ' +
            'meaning a stable interest rate. In five of eighteen projects, between 12 and 28 percent of debts fitted an ' +
            'exponential model instead. Those are the ones whose cost compounds, and they are the ones worth acting on ' +
            'first. Age and size are proxies; the growth rate is the thing being paid for.'
    },
    {
        setup: 'Your linter is clean and your team concludes the architecture carries no debt.',
        question: 'Why does that not follow?',
        a: 'Linters miss style',
        b: 'Linters run late',
        c: 'Architecture escapes analyzers',
        e: 'Coverage was low',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Debt Detection'],
        explanation: 'Code-level debt is readily detected by static analysers and often refactored incrementally. ' +
            'Architectural debt is the opposite on both counts: it is hard to identify, it propagates through architectural ' +
            'dependencies, and its remediation cost is wide-ranging enough that teams routinely avoid it. A clean analyser ' +
            'run says something about the code and nothing about the structure the code sits in.'
    },
    {
        setup: 'Your company plans to schedule architectural refactoring into every quarter deliberately.',
        question: 'What actually triggers refactoring?',
        a: 'Planned roadmaps',
        b: 'Quarterly reviews',
        c: 'Delivery crises',
        e: 'Tool upgrades',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Reactive Refactoring'],
        explanation: 'A multiple-case study across seven sites at five large companies found architectural debt accumulating ' +
            'constantly and largely unavoidably, with refactoring overlooked during prioritisation and then triggered ' +
            'reactively once a development crisis arrived. Planning it is the right intention and it is not what the ' +
            'studied organisations achieved. Making the debt visible is what postpones the crisis.'
    },
    {
        setup: 'Two files carry architectural smells. Two comparable files are clean.',
        question: 'How do their change patterns differ?',
        a: 'Smelly change less',
        b: 'Clean change more',
        c: 'Smelly co-change more',
        e: 'Both change equally',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Architectural Smells'],
        explanation: 'Comparing pairs of files, the median co-change rate was higher when both files carried smells than ' +
            'when one did, and higher again than when neither did. The effect grew more pronounced as the files got larger. ' +
            'Co-change is the mechanism by which architectural debt turns into effort: a change that should be local ends up ' +
            'touching files that had no business being involved.'
    },
    {
        setup: 'Two systems of similar size both carry heavy coupling. You propose the same refactoring for each.',
        question: 'What decides the payoff?',
        a: 'The team size',
        b: 'The language',
        c: 'The structure shape',
        e: 'The release cadence',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Refactoring Payoff'],
        explanation: 'Two systems of similar size, one hierarchical and one core-periphery, both showed tightly coupled ' +
            'components costing more to maintain. The benefit available from refactoring differed sharply between them, ' +
            'because the shape determines how much of the coupling can actually be removed. The same intervention on the ' +
            'same symptom returns different amounts depending on the structure it lands in.'
    },
    {
        setup: 'Your most architecturally complex service ships fewer features than the others each quarter.',
        question: 'Where is that effort going?',
        a: 'Code review',
        b: 'Documentation',
        c: 'Bug fixing',
        e: 'Deployment',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Complexity Cost'],
        explanation: 'Across 1,252 projects, higher propagation cost and more structural anti-patterns went with more lines ' +
            'of code spent on bug fixing rather than on features. This is a correlation and the direction is not ' +
            'established, so it does not license a promise that reducing complexity buys feature throughput. What it does ' +
            'support is that complexity is measurable and need not be argued from developer intuition alone.'
    },
    {
        setup: 'Your services are cut one way and your teams are organised another way entirely.',
        question: 'What does that mismatch produce?',
        a: 'Faster delivery',
        b: 'Lower cost',
        c: 'More debt',
        e: 'Clearer ownership',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Conway Misalignment'],
        explanation: 'A case study of a system with over a hundred microservices serving fifteen thousand locations found ' +
            'that misalignment between architectural and organisational structure worsened debt accumulation, and that ' +
            'inadequate communication contributed significantly to it. Service boundaries that cut across team boundaries ' +
            'force coordination the architecture was supposed to remove, and the cost shows up as debt rather than as delay.'
    },
    {
        setup: 'You finish paying down a large architectural debt and measure the dependency graph afterwards.',
        question: 'What often happens to complexity?',
        a: 'It falls sharply',
        b: 'It falls slightly',
        c: 'It centralises further',
        e: 'It disperses evenly',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Debt Repayment'],
        explanation: 'Tracing debt from introduction to repayment, incoming dependencies rose by around 57 percent on ' +
            'average after repayment and outgoing by around 27 percent, a shift toward centralisation. Quality improves in ' +
            'the short term and the architecture gets more concentrated in the process. Repayment is a real gain and not a ' +
            'free one, which is an argument for measuring after the refactoring rather than declaring victory at merge.'
    },
    {
        setup: 'You audit why an open-source system degraded architecturally over a decade.',
        question: 'What causes appear most often?',
        a: 'Poor initial design',
        b: 'Wrong language choice',
        c: 'Change without awareness',
        e: 'Weak code review',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Degradation Causes'],
        explanation: 'A review of 74 studies put rapid evolution, frequent change and a lack of developer awareness at the ' +
            'top of the reported causes of architectural degradation, with code smells and architectural smells as the ' +
            'clearest symptoms. The starting design is rarely the problem. Erosion is something a system accumulates while ' +
            'people who cannot see the structure keep changing it, which is why making it visible is the usual mitigation.'
    },
    {
        setup: 'You benchmark your microservice practices against what the literature advocates.',
        question: 'How much do teams vary?',
        a: 'Barely at all',
        b: 'Only in tooling',
        c: 'Widely, against advice',
        e: 'Only in size',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Industry Practice'],
        explanation: 'Microservice systems built in industry vary widely in the practices they adopt and in the benefits ' +
            'they achieve, and differ markedly from what the literature advocates. The variation is itself the finding. It ' +
            'means a practice recommended in a paper has not been shown to be what successful teams actually do, and that ' +
            'benchmarking against the literature benchmarks against an idealisation.'
    },
    {
        setup: 'The literature ties microservice adoption tightly to DevOps maturity in the teams that succeed.',
        question: 'How strong is that link observed?',
        a: 'Stronger than described',
        b: 'Exactly as described',
        c: 'Weaker than described',
        e: 'Entirely absent',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'DevOps'],
        explanation: 'A cross-company ethnographic study found the relationship between DevOps adoption and microservice ' +
            'adoption weaker in observed teams than the literature describes. Weaker is not absent: teams do pair them, and ' +
            'the pairing is not the near-prerequisite it is written up as. Treating DevOps maturity as a gate on migration ' +
            'is stronger than the evidence supports.'
    },
    {
        setup: 'You add Service Facade and Event-Driven Messaging expecting the system to evolve more easily.',
        question: 'What did the experiment measure?',
        a: 'Clear evolvability gains',
        b: 'Clear evolvability losses',
        c: 'Little decisive effect',
        e: 'Gains for novices',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Service Patterns'],
        explanation: 'A controlled experiment on two functionally equivalent service-based systems found no clear evidence ' +
            'of a decisive positive effect from service-based patterns on evolvability. The metric analysis split: the ' +
            'pattern version measured worse for size and granularity and slightly better for coupling. The authors expect ' +
            'any effect to appear only with more experienced developers or a larger system.'
    },
    {
        setup: 'You ask twenty teams that migrated why they did it, and rank their answers.',
        question: 'What sits below the top two?',
        a: 'Maintainability',
        b: 'Scalability',
        c: 'Performance',
        e: 'Team autonomy',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Migration Motivation'],
        explanation: 'Maintainability and scalability are consistently ranked by practitioners as the dominant motivations ' +
            'for migrating to microservices, ahead of performance. Performance is the benefit most often argued about and ' +
            'is not the one teams say they were buying. This is what practitioners report as their motivation, which is a ' +
            'separate question from what the migration delivered.'
    },
    {
        setup: 'Your migration has named its service boundaries and the team expects the rest to be easier.',
        question: 'What is reported hardest next?',
        a: 'Deployment automation',
        b: 'Boundary refinement',
        c: 'Data decomposition',
        e: 'Team restructuring',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Database Decomposition'],
        explanation: 'Inter-service communication and database decomposition sit at the top of the reported difficulty ' +
            'list, above identifying the boundaries themselves. Most published research concentrates on the decomposition ' +
            'of the code, which is the part with tooling. Data consistency across services is the challenge teams report ' +
            'persisting after the migration is nominally complete.'
    },
    {
        setup: 'You look for a standard metric to compare your decomposition against other teams.',
        question: 'What does the field provide?',
        a: 'Several agreed metrics',
        b: 'Mature tooling support',
        c: 'Little agreed ground',
        e: 'Vendor benchmarks only',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Decomposition Tooling'],
        explanation: 'Monolith decomposition remains immature as a practice: standardised metrics, datasets and baselines ' +
            'have not been established and tool support is thin. That is a statement about the research field rather than ' +
            'about any one team\'s migration. It does mean that a claim your decomposition is better than another team\'s ' +
            'has no agreed measure behind it.'
    },
    {
        setup: 'A vendor quotes a ten to twenty-five percent throughput cost for strong consistency.',
        question: 'What deployment does that assume?',
        a: 'Any deployment',
        b: 'Multi-region clusters',
        c: 'Single-region clusters',
        e: 'Single-node clusters',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Throughput'],
        explanation: 'Benchmarks of three-replica NoSQL clusters put the cost of strong consistency at roughly 10 to 25 ' +
            'percent of throughput against eventual consistency in single-region deployments, with one centralised ' +
            'Cassandra cluster measured at up to 22 percent. The figure is per product and per workload, and it is the ' +
            'single-region number: spreading the cluster changes it by an order of magnitude.'
    },
    {
        setup: 'A benchmark reports the worst case for strong consistency on Cassandra and Redis workloads.',
        question: 'How far can throughput fall?',
        a: 'About ten percent',
        b: 'About thirty percent',
        c: 'About ninety percent',
        e: 'About sixty percent',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Worst-Case Cost'],
        explanation: 'Under specific workloads the reported cost is far larger than the usual figure: operations per second ' +
            'fell by up to 95 percent in Cassandra, and enforcing strong consistency in Redis produced execution times over ' +
            'twenty times slower. These are the extremes of particular products and workloads rather than a general price, ' +
            'which is why quoting either number without the workload is misleading.'
    },
    {
        setup: 'The same cluster is measured centralised and then spread across three regions.',
        question: 'What explains the larger cost?',
        a: 'The consistency setting',
        b: 'The replica count',
        c: 'The geographic spread',
        e: 'The client library',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Geographic Distribution'],
        explanation: 'Geographic distribution, not the consistency setting alone, is what makes strong consistency ' +
            'expensive. The same three-replica cluster cost about 22 percent centralised and showed read and write latency ' +
            'increases of several hundred percent once replicas and clients were spread across regions. The setting is the ' +
            'same in both runs, so it cannot be what explains the difference.'
    },
    {
        setup: 'You need strong consistency and want the latency it costs to come down.',
        question: 'What can reduce that cost?',
        a: 'More replicas',
        b: 'Fewer regions only',
        c: 'Coordinated read-write settings',
        e: 'Larger page sizes',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Consistency Tuning'],
        explanation: 'Coordinating the read and write consistency settings together can minimise response time while still ' +
            'guaranteeing strong consistency, so the cost is a function of configuration rather than a fixed price. The ' +
            'floor stays above eventual consistency and the tuning is per workload, depending on the proportion of reads to ' +
            'writes. It is a discount, not an exemption.'
    },
    {
        setup: 'Three NoSQL products are benchmarked on your workload, and one leads on throughput.',
        question: 'Is it also lowest latency?',
        a: 'Always the same',
        b: 'Usually the same',
        c: 'Not necessarily',
        e: 'Only when replicated',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Database Selection'],
        explanation: 'Benchmarking three NoSQL products on the same workload and the same hardware changed throughput by an ' +
            'order of magnitude, and the highest-throughput product was not the lowest-latency one. Product choice is ' +
            'therefore a larger lever than most tuning, and it is two levers rather than one. Which product wins is ' +
            'specific to the workload and to the replication protocol underneath it.'
    },
    {
        setup: 'You are asked to pick one consistency level for the whole deployment.',
        question: 'What do production applications do?',
        a: 'Pick one level',
        b: 'Pick the strongest',
        c: 'Mix several levels',
        e: 'Avoid the choice',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Tunable Consistency'],
        explanation: 'Consistency requirements are per-operation rather than per-system in practice, and production ' +
            'applications use several levels within one deployment. A single system-wide setting either overpays on the ' +
            'operations that did not need it or underserves the ones that did. This holds for stores that offer tunable ' +
            'levels, which is what makes the question worth asking at all.'
    },
    {
        setup: 'You compare centralised and decentralised scaling policy styles on the same modelled application.',
        question: 'How did performance differ?',
        a: 'Centralised won clearly',
        b: 'Decentralised won clearly',
        c: 'Barely at all',
        e: 'Results were unstable',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Scaling Policies'],
        explanation: 'Three scaling policies of different styles all improved performance for the evaluated scenario, with ' +
            'no significant difference between them on performance. The trade-offs appeared in cost, efficiency and ' +
            'complexity instead. Choosing a policy style for its performance is therefore choosing on the one dimension ' +
            'the comparison could not separate.'
    },
    {
        setup: 'A storage fault corrupts the metrics your autoscaler reads during a traffic spike.',
        question: 'Which scaling mode suffers more?',
        a: 'Vertical scaling',
        b: 'Neither noticeably',
        c: 'Horizontal scaling',
        e: 'Both equally',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Autoscaling'],
        explanation: 'Controlled fault injection found horizontal autoscaling markedly more susceptible than vertical to ' +
            'transient metric anomalies, particularly near threshold boundaries. Storage faults produced the largest cost ' +
            'overhead and routing anomalies biased autoscalers consistently towards under-provisioning. An autoscaler ' +
            'cannot tell a genuine workload change from a failure artefact unless it is designed to.'
    },
    {
        setup: 'You compare the autoscalers of three major cloud providers against control-theoretic alternatives.',
        question: 'Which handled the trade-off better?',
        a: 'The provider autoscalers',
        b: 'Neither consistently',
        c: 'The theoretical alternatives',
        e: 'Both identically',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Autoscaling'],
        explanation: 'Evaluated in simulation and in cloud deployments across synthetic and real workloads, solutions based ' +
            'on control theory and queueing theory outperformed the industrial autoscalers in most cases on the trade-off ' +
            'between service level violations and optimal resource use. Most cases rather than all, which is the honest ' +
            'boundary and still enough to stop treating the default as the ceiling.'
    },
    {
        setup: 'Your service scales on a CPU threshold and you optimise cost and availability jointly instead.',
        question: 'What did that change deliver?',
        a: 'Cost only',
        b: 'Availability only',
        c: 'Both improved',
        e: 'Neither improved',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Cloud Cost'],
        explanation: 'Multi-objective optimisation of availability against cost, evaluated on two open-source microservice ' +
            'applications, found configurations with one to two more nines of availability and 6 to 18 percent lower cost ' +
            'than the default CPU-based autoscaler. The gap is against the default rather than against a carefully tuned ' +
            'threshold, which is what most teams are actually running.'
    },
    {
        setup: 'A paper reports its new autoscaling policy beating a static provisioning baseline.',
        question: 'What does that not establish?',
        a: 'Its reported numbers',
        b: 'Its workload fit',
        c: 'Its general advantage',
        e: 'Its cost model',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Scaling Policies'],
        explanation: 'A newly proposed policy is seldom compared against the state of the art, and is often compared only ' +
            'to static provisioning against a predefined target. Relative performance differs by workload, so an advantage ' +
            'shown that way does not transfer to another operating condition. The criticism lands on the evaluation ' +
            'practice as much as on any policy.'
    },
    {
        setup: 'Your autoscaler releases a surplus instance twenty minutes into its billing hour.',
        question: 'What does that waste?',
        a: 'Nothing at all',
        b: 'Only warm caches',
        c: 'The paid remainder',
        e: 'Only the metrics',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Cloud Cost'],
        explanation: 'Under per-period billing the remainder of a released instance\'s period is already paid for, and ' +
            'quarantining surplus instances until the period ends rather than terminating them immediately cut simulated ' +
            'rental cost by about 7 percent while improving the achieved service level. The size of the gain depends ' +
            'entirely on the billing granularity, which per-second billing shrinks towards nothing.'
    },
    {
        setup: 'The case studies your plan cites all come from platforms serving hundreds of millions.',
        question: 'What are they evidence for?',
        a: 'Any organisation',
        b: 'Smaller organisations',
        c: 'Similar platforms',
        e: 'Newer platforms',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Migration Motivation'],
        explanation: 'The benefits smaller organisations expect from a microservice migration are extrapolated from ' +
            'large-platform case studies, and the evidence does not support that extrapolation for systems that can still ' +
            'be scaled vertically. The case studies are sound evidence about the platforms they describe. The step that ' +
            'fails is the one nobody writes down, from those platforms to yours.'
    },
    {
        setup: 'You sequence the migration as a cheap modular monolith step and an expensive services step.',
        question: 'What is wrong with that split?',
        a: 'The order',
        b: 'The naming',
        c: 'The cost estimate',
        e: 'The tooling',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Modular Monolith'],
        explanation: 'Migration effort and performance cost are already significant at the intermediate step of a modular ' +
            'monolith, before any move to separate services. The order is defensible and the pricing is not: the first step ' +
            'is a real architectural change with a real bill. Calling it the cheap half underestimates the work twice, ' +
            'once now and again when the second step is planned against a wrong baseline.'
    },
    {
        setup: 'Your migration plan assigns every task to the platform engineering team alone.',
        question: 'What does that plan miss?',
        a: 'The testing effort',
        b: 'The tooling effort',
        c: 'The organisational change',
        e: 'The review effort',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Migration Effort'],
        explanation: 'A microservice migration is a long-running organisational change rather than a technical one, and a ' +
            'large share of the work is building supporting infrastructure and changing how software is developed. A plan ' +
            'owned by one team can deliver the services. It cannot deliver the change in how everyone else works, which is ' +
            'the part that decides whether the services help.'
    },
    {
        setup: 'You need a model that describes the trade-off both during and outside a partition.',
        question: 'Which one covers both?',
        a: 'CAP',
        b: 'ACID',
        c: 'PACELC',
        e: 'BASE',
        mmr: 350,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'The consistency and latency trade-off applies even when no partition is occurring, which is the part ' +
            'of the design space CAP does not describe. PACELC names both halves: during a partition, availability against ' +
            'consistency; else, latency against consistency. The second half is where a system spends nearly all of its ' +
            'life, and it is the half CAP is most often stretched to cover.'
    },
    {
        setup: 'You benchmark the same workload on three NoSQL products and compare their throughput.',
        question: 'How large was the gap?',
        a: 'Single-digit percent',
        b: 'Twofold difference',
        c: 'Tenfold difference',
        e: 'Threefold difference',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Database Selection'],
        explanation: 'Benchmarking on the same workload and the same hardware changed throughput by an order of magnitude ' +
            'between products, and the highest-throughput product was not the lowest-latency one. Product choice is ' +
            'therefore a larger lever than most of the tuning it usually competes with for attention, and it is two levers ' +
            'rather than one.'
    },
    {
        setup: 'You want to trade all three CAP properties rather than surrender one outright.',
        question: 'What must the system do?',
        a: 'Prevent partitions',
        b: 'Mask partitions',
        c: 'Detect partitions',
        e: 'Record partitions',
        mmr: 350,
        tags: ['Consistency & Its Price', 'CAP'],
        explanation: 'By handling partitions explicitly, a designer can trade off all three properties rather than ' +
            'surrendering one of them. Handling explicitly starts with detection: a system that cannot tell it is ' +
            'partitioned has no decision to make and takes whatever behaviour its defaults imply. Recording the event ' +
            'afterwards is useful for recovery and is not what the trade-off needs.'
    },
    {
        setup: 'You cannot assume a stronger isolation level always lowers your integrity violations.',
        question: 'What follows from that?',
        a: 'Serializable everywhere',
        b: 'The weakest level',
        c: 'Your own measurement',
        e: 'The vendor default',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'In an identified region of the configuration space, set by multiprogramming level and contention ' +
            'frequency, snapshot isolation produced more integrity violations than multi-version read committed despite ' +
            'being the stronger level. The inversion holds in part of the space rather than everywhere, which is exactly ' +
            'why the answer is to measure your own configuration rather than to reverse the rule.'
    },
    {
        setup: 'Your complexity metric falls and your bug-fixing share falls in the same quarter.',
        question: 'What may you conclude?',
        a: 'The first caused',
        b: 'The second caused',
        c: 'Neither direction yet',
        e: 'Both caused equally',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Complexity Cost'],
        explanation: 'The association between architectural complexity and effort spent bug-fixing is correlational across ' +
            '1,252 projects and the direction is not established. Two things moving together in one quarter is the weakest ' +
            'form of the same evidence. A later study adds shape rather than direction: the adverse effect is amplified ' +
            'only where complexity is already high.'
    },
    {
        setup: 'Your largest files also carry the most architectural smells and co-change constantly.',
        question: 'What confounds that measurement?',
        a: 'The file age',
        b: 'The commit count',
        c: 'The file size',
        e: 'The author count',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Architectural Smells'],
        explanation: 'Files carrying architectural smells co-change more frequently than clean files, and the effect ' +
            'strengthens as the files grow larger. Size is therefore both an amplifier and a confound: the worst cases are ' +
            'large and smelly, and a size metric alone would have flagged them. Separating the two needs the smell ' +
            'detection and the size controlled for, not either on its own.'
    },
    {
        setup: 'A pattern is already in your codebase and half the team has never met it.',
        question: 'What is cheapest to change?',
        a: 'Remove the pattern',
        b: 'Simplify the pattern',
        c: 'Teach the pattern',
        e: 'Rename the pattern',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'A multi-site replication found Decorator preferable to the simpler solution during maintenance, but ' +
            'only for developers with prior knowledge of the pattern, and Abstract Factory needed more knowledge still. ' +
            'The moderator is knowledge of the specific pattern. That makes teaching it the intervention that changes the ' +
            'outcome without touching the code at all.'
    },
    {
        setup: 'You want to find the organisational coupling your architecture diagram cannot show.',
        question: 'Where should you look?',
        a: 'In the diagram',
        b: 'In the interfaces',
        c: 'In the commits',
        e: 'In the backlog',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Organisational Coupling'],
        explanation: 'A study of 38 open-source microservice projects measured organisational coupling through microservice ' +
            'ownership and cross-service contribution, finding it caused mainly by leaders and major contributors working ' +
            'across several services. It lives in who committed what and where, which is why an architecture diagram ' +
            'showing clean service boundaries can be accurate and still miss it.'
    },
    {
        setup: 'You assume every architectural debt you carry grows more expensive at the same rate.',
        question: 'What do most actually do?',
        a: 'Grow exponentially',
        b: 'Stop growing',
        c: 'Grow linearly',
        e: 'Shrink slowly',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Debt Interest'],
        explanation: 'Most architectural debts accrue interest at a stable linear rate, while a minority accrue at an ' +
            'exponential rate. Assuming a uniform rate is nearly right about most of them and wrong about the ones that ' +
            'matter. The minority is the entire reason prioritising pays: under a uniform rate, any order of repayment ' +
            'would cost the same in the end.'
    },
    {
        setup: 'Your microservice system pays down debt quickly and accrues it again just as fast.',
        question: 'How unusual is that cycle?',
        a: 'Rarely reported',
        b: 'Never reported',
        c: 'Commonly reported',
        e: 'Reported once',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Microservice Debt'],
        explanation: 'Microservice architectures are promised loose coupling and are nonetheless notably vulnerable to ' +
            'technical debt, cycling rapidly through accumulation and repayment. The rapid cycle is what the case studies ' +
            'describe rather than an anomaly in your team. Shared databases and poor API design are the debts practitioners ' +
            'report most, and both are couplings the style was supposed to prevent.'
    },
    {
        setup: 'You buy a debt tool to manage the architectural decisions your survey named as the source.',
        question: 'What do practitioners report?',
        a: 'Tools suffice',
        b: 'Tools help mostly',
        c: 'Tools miss details',
        e: 'Tools mislead entirely',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Debt Causes'],
        explanation: 'A survey of 1,831 practitioners put architectural decisions at the top as the source of technical ' +
            'debt, and the same respondents reported that existing tools are not helpful in managing the details. They ' +
            'valued the debt metaphor as a way to talk to non-technical audiences. What they did not have was an ' +
            'instrument that reached the level where the debt was actually being created.'
    },
    {
        setup: 'A reviewer flags a cyclic dependency in a change, and you wonder whether flagging helps.',
        question: 'What usually follows?',
        a: 'The symptom persists',
        b: 'The symptom spreads',
        c: 'The symptom goes',
        e: 'The review stalls',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Erosion Symptoms'],
        explanation: 'Across two OpenStack projects, most code reviews that identified an erosion symptom had a positive ' +
            'impact on removing it, though a few symptoms remained and were ignored. The share of comments discussing ' +
            'erosion was small but notable, and the declining trend over time suggests the architecture stabilises. Review ' +
            'is a detector that is already running and already free.'
    },
    {
        setup: 'Your monolith and its service split are both replicated across four machines under load.',
        question: 'Which reaches optimum sooner?',
        a: 'The monolith',
        b: 'Neither clearly',
        c: 'The service split',
        e: 'Both together',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Replication'],
        explanation: 'Once the workload is replicated and scaled out, the microservice architecture outperforms the ' +
            'monolith, is more efficient in memory and CPU, and reaches optimal performance with fewer replicas. This is ' +
            'the regime where the microservice case is genuinely supported, and it is the exact reverse of the ' +
            'single-machine result, which is equally well supported.'
    },
    {
        setup: 'You compare memory allocated to memory actually used in a serverless deployment.',
        question: 'How far apart are they?',
        a: 'Equal amounts',
        b: 'Double the use',
        c: 'Several times more',
        e: 'Less than used',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Serverless'],
        explanation: 'Serverless scaling policies allocate two to ten times more memory than is actively used, alongside ' +
            'instance churn worth 10 to 40 percent of request-handling CPU cycles. The gap is a property of the scaling ' +
            'policy rather than of the application, and reducing it degrades performance in current systems, so it is a ' +
            'trade the platform has made on your behalf.'
    },
    {
        setup: 'You must choose between two published autoscaling policies for your workload.',
        question: 'What do the papers lack?',
        a: 'Cost models',
        b: 'Source code',
        c: 'Mutual comparison',
        e: 'Workload traces',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Scaling Policies'],
        explanation: 'A newly proposed autoscaling policy is seldom compared against the state of the art, and is often ' +
            'compared only to static provisioning against a predefined quality target. Relative performance differs by ' +
            'workload, so two policies each beating a static baseline tell you nothing about which beats the other on ' +
            'yours. The gap is in the evaluation practice rather than in the policies.'
    },
    {
        setup: 'Your organisation surveys teams on why they migrated and publishes the ranking as an outcome.',
        question: 'What is wrong with that?',
        a: 'The sample size',
        b: 'The ranking method',
        c: 'The word outcome',
        e: 'The survey timing',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Migration Outcomes'],
        explanation: 'Maintainability and scalability are consistently ranked by practitioners as the dominant motivations ' +
            'for migrating, and few studies assess whether the migration delivered either. A motivation survey answers ' +
            'what teams wanted. Publishing it as an outcome answers a question nobody measured, and the substitution is ' +
            'common enough that the ledger keeps the two claims separate on purpose.'
    },
    {
        setup: 'You must decide whether to extract one service or to run a full migration programme.',
        question: 'Which finding applies to extraction?',
        a: 'The organisational one',
        b: 'The infrastructure one',
        c: 'Neither directly',
        e: 'The tooling one',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Migration Effort'],
        explanation: 'The finding that a migration is a long-running organisational change, with much of the work in ' +
            'infrastructure and in how software is developed, is drawn from large organisational migrations rather than ' +
            'from a single service extraction. Extracting one service is a smaller thing that the evidence does not ' +
            'describe, and borrowing the caution wholesale would overstate what is known.'
    },
    {
        setup: 'Your team splits services by business capability because that is the standard advice.',
        question: 'What do mature teams weigh?',
        a: 'Capability boundaries',
        b: 'Bounded contexts',
        c: 'Resource consumption',
        e: 'Team preferences',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Service Boundaries'],
        explanation: 'Teams with two or more years of microservice experience deliberately deviate from standard ' +
            'decomposition advice, splitting services by resource consumption and intended deployment infrastructure ' +
            'rather than by business capability. The advice is a reasonable first position. The evidence is that ' +
            'experienced teams move off it, which is different from the advice being wrong to start with.'
    },
    {
        setup: 'You compare a decomposition against another team\'s using the metrics each of you chose.',
        question: 'What does that comparison prove?',
        a: 'Yours is better',
        b: 'Theirs is better',
        c: 'Very little',
        e: 'Both are equal',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Decomposition Tooling'],
        explanation: 'Monolith decomposition remains immature as a practice, with no standardised metrics, datasets or ' +
            'baselines established and thin tool support. Two teams measuring with instruments they each picked are not ' +
            'measuring the same thing. The absence is in the field rather than in either team, and it is why such ' +
            'comparisons stay arguments rather than becoming findings.'
    },
    {
        setup: 'Your single-region cluster is moved to three regions and the consistency setting stays the same.',
        question: 'What changes about the cost?',
        a: 'Nothing changes',
        b: 'It falls slightly',
        c: 'It rises sharply',
        e: 'It rises slightly',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Geographic Distribution'],
        explanation: 'Geographic distribution rather than the consistency setting alone is what makes strong consistency ' +
            'expensive. The same three-replica cluster cost about 22 percent centralised and showed read and write latency ' +
            'increases of several hundred percent once spread across regions. The setting is unchanged in both runs, which ' +
            'is what isolates distance as the cause.'
    },
    {
        setup: 'You are told strong consistency has one price and you should budget for it once.',
        question: 'What makes the price move?',
        a: 'The vendor contract',
        b: 'The client library',
        c: 'Workload and geography',
        e: 'The schema design',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Throughput'],
        explanation: 'The reported cost of strong consistency ranges from about 10 percent in a centralised cluster to ' +
            'over 600 percent in latency when replicas and clients are globally distributed, and up to 95 percent of ' +
            'throughput on particular products and workloads. Workload shape and geographic spread are what move it, ' +
            'which is why a single budgeted figure is a guess wearing a decimal point.'
    },
    {
        setup: 'A checker generates workloads for a week and finds one isolation anomaly in your database.',
        question: 'How should you weigh that?',
        a: 'Weak evidence',
        b: 'Thin evidence',
        c: 'Strong evidence',
        e: 'Evidence of correctness',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Isolation Checking'],
        explanation: 'A found anomaly witnesses a violation of a stated guarantee, which is why checkers are built to ' +
            'produce them: the finding is asymmetric. One anomaly shows the guarantee does not hold, while a week without ' +
            'one shows only that this workload and these faults did not reach the failure. The absence is the weak half ' +
            'of the evidence, not the presence.'
    },
    {
        setup: 'You raise the isolation level of a contended workload and measure the violations afterwards.',
        question: 'Why measure rather than assume?',
        a: 'Levels are slow',
        b: 'Levels are costly',
        c: 'Inversions exist',
        e: 'Levels are optional',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'In an identified region of the configuration space, set by multiprogramming level and contention ' +
            'frequency, snapshot isolation produced more integrity violations than multi-version read committed despite ' +
            'sitting higher in the ordering. The inversion is regional rather than general. The lesson is that the ' +
            'ordering is a guide and your configuration is the fact.'
    },
    {
        setup: 'Your complexity is already high and you reduce it slightly in one module.',
        question: 'What does the evidence predict?',
        a: 'No effect',
        b: 'A small effect',
        c: 'A larger effect',
        e: 'A negative effect',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Complexity Cost'],
        explanation: 'The adverse effects of team instability and knowledge diversity on maintenance productivity are ' +
            'significantly amplified only when software complexity grows high, which makes the relationship non-linear ' +
            'rather than proportional. Work at the high end of the range therefore has more available to it than the same ' +
            'work lower down. The direction of causation is still not established.'
    },
    {
        setup: 'A pipeline reports smells in files that are also your largest and most-changed.',
        question: 'What must you control for?',
        a: 'The commit authors',
        b: 'The review times',
        c: 'The file size',
        e: 'The branch count',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Architectural Smells'],
        explanation: 'Files carrying architectural smells co-change more frequently than clean files, and the effect ' +
            'strengthens as files grow larger. Without controlling for size, a smell report and a size report point at the ' +
            'same files and neither tells you which property is doing the work. The pipeline that measures both is more ' +
            'informative than either on its own.'
    },
    {
        setup: 'Your team has used one pattern for years and a new hire has never seen it.',
        question: 'What follows for maintenance?',
        a: 'Equal maintenance',
        b: 'Faster maintenance',
        c: 'Slower maintenance',
        e: 'Fewer defects',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'A multi-site replication found the maintenance benefit of Decorator held only for developers with ' +
            'prior knowledge of the pattern, and Abstract Factory required more knowledge still before it beat the simpler ' +
            'solution. The moderator is knowledge of the specific pattern rather than experience in general, so a capable ' +
            'engineer meeting an unfamiliar pattern is in the unfavourable case.'
    },
    {
        setup: 'Your commit history shows two people touching most services and everyone else touching one.',
        question: 'What have you found?',
        a: 'Healthy ownership',
        b: 'Staffing gaps',
        c: 'Organisational coupling',
        e: 'Review bottlenecks',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Organisational Coupling'],
        explanation: 'Across 38 open-source microservice projects, organisational coupling was caused mainly by the ' +
            'leaders and major contributors of the microservices working across service boundaries. The pattern looks like ' +
            'seniority and behaves like coupling: it creates managerial cost and technical debt that the architecture ' +
            'diagram, which is correct, cannot show.'
    },
    {
        setup: 'You reduce your team to people of identical seniority to make debt discussions faster.',
        question: 'What does that cost the team?',
        a: 'Meeting time',
        b: 'Review depth',
        c: 'Debt coverage',
        e: 'Tooling budget',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Debt Causes'],
        explanation: 'Experienced developers concentrate on human factors as causes of technical debt and external quality ' +
            'attributes as effects, while less experienced ones concentrate on technical issues and internal quality. ' +
            'Homogeneous experience erodes the team\'s ability to manage debt, because the half nobody is looking at goes ' +
            'unidentified rather than being judged unimportant.'
    },
    {
        setup: 'You want to catch architectural decay early rather than after it has hardened.',
        question: 'What does forecasting need?',
        a: 'Issue history alone',
        b: 'Release notes',
        c: 'Architectural views',
        e: 'Team surveys',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Forecasting Decay'],
        explanation: 'Models using multiple architectural views, structural and semantic, together with architectural ' +
            'metrics predicted low architectural quality with high performance, including decay that appeared suddenly in ' +
            'a module. Activity records describe what changed rather than how the parts relate, which is why they are the ' +
            'weaker signal for a problem defined by relationships.'
    },
    {
        setup: 'Your aging system is stable, well staffed and slowly becoming harder to change.',
        question: 'What does the evidence recommend?',
        a: 'Maintain indefinitely',
        b: 'Rebuild immediately',
        c: 'Plan its retirement',
        e: 'Freeze all change',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'System Atrophy'],
        explanation: 'Architectural improvements slow atrophy but do not stop it, and the modularity antidote loses ' +
            'potency as a system ages. The authors\' conclusion is that organisations must plan to eventually phase these ' +
            'systems out rather than just hoping to maintain them. That is a planning horizon rather than an instruction ' +
            'to rewrite anything today.'
    },
    {
        setup: 'A policy comparison shows three scaling styles performing indistinguishably on your workload.',
        question: 'Where should you look next?',
        a: 'Raw throughput',
        b: 'Raw latency',
        c: 'Cost and complexity',
        e: 'Error rates',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Scaling Policies'],
        explanation: 'Three scaling policies of different styles all improved performance in the evaluated scenario with ' +
            'no significant difference between them, and the trade-offs appeared instead in cost, efficiency and ' +
            'complexity. When the dimension you were comparing on cannot separate the candidates, the decision has to move ' +
            'to the dimensions that can.'
    },
    {
        setup: 'You run a serverless workload and want to know where your memory bill actually goes.',
        question: 'What holds most of it?',
        a: 'Active requests',
        b: 'Cached responses',
        c: 'The scaling policy',
        e: 'Runtime libraries',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Serverless'],
        explanation: 'Serverless scaling policies allocate two to ten times more memory than is actively used, alongside ' +
            'instance churn equivalent to 10 to 40 percent of request-handling CPU cycles. The allocation is a property of ' +
            'how the platform keeps capacity warm rather than of what the application does, which is why tuning the ' +
            'application will not reach it.'
    },
    {
        setup: 'You must justify replacing a default CPU-threshold autoscaler with something else.',
        question: 'What figures support that?',
        a: 'Latency percentiles',
        b: 'Utilisation averages',
        c: 'Availability and cost',
        e: 'Deployment counts',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Cloud Cost'],
        explanation: 'Multi-objective optimisation of availability against cost found configurations with one to two more ' +
            'nines of availability and 6 to 18 percent lower cost than the industry-standard CPU-based autoscaler on two ' +
            'microservice applications. Those are the two figures a business case is made of, and they were improved ' +
            'together rather than traded against each other.'
    },
    {
        setup: 'Two microservice systems in the same sector report opposite experiences of the style.',
        question: 'What should you conclude?',
        a: 'Someone is mistaken',
        b: 'The style failed',
        c: 'Variation is expected',
        e: 'The sector differs',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Industry Practice'],
        explanation: 'Microservice systems built in industry vary widely in the practices they adopt and the benefits they ' +
            'achieve, and differ markedly from what the literature advocates. Two opposite reports are the expected shape ' +
            'of that evidence rather than a contradiction to resolve. Reconciling them by declaring one wrong discards the ' +
            'finding that the variation itself is the result.'
    },
    {
        setup: 'You expect polyglot freedom to be the main benefit your teams take from the split.',
        question: 'What do observed systems show?',
        a: 'Freedom widely used',
        b: 'Freedom used carefully',
        c: 'Freedom rarely used',
        e: 'Freedom used early',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Polyglot Persistence'],
        explanation: 'Most industrial microservice systems do not exhibit the technological diversity commonly expected ' +
            'of the style, and very few teams strictly follow the principle that each service may choose its own stack. ' +
            'Mature teams report declining it deliberately because multiple languages destroy reuse across services. The ' +
            'freedom is real, available, and mostly refused on purpose.'
    },
    {
        setup: 'A new team copies the boundary rules that an experienced team uses successfully.',
        question: 'What risk does that carry?',
        a: 'Slower delivery',
        b: 'Wrong tooling',
        c: 'Skipped groundwork',
        e: 'Higher cost',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Service Boundaries'],
        explanation: 'Mature teams deliberately deviate from standard decomposition advice, splitting by resource ' +
            'consumption and intended deployment infrastructure rather than by business capability. That deviation is ' +
            'reported by teams with two or more years of experience and is not offered as advice for a first migration. ' +
            'Copying the destination skips the work that made it reachable.'
    },
    {
        setup: 'Your migration is justified by an expected improvement in how fast the team ships.',
        question: 'What does the evidence offer?',
        a: 'A supporting result',
        b: 'A measured gain',
        c: 'No measured gain',
        e: 'A measured loss',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Velocity'],
        explanation: 'A retrospective cohort study comparing microservice-first projects against comparable monolithic ' +
            'ones found no statistically significant difference in velocity, and adjusting for confounders did not ' +
            'produce one. That is a null result rather than evidence of harm, and it removes velocity from the list of ' +
            'benefits a migration case can lean on.'
    },
    {
        setup: 'You cite CAP in a design document and a reviewer objects to the framing.',
        question: 'What is the fair objection?',
        a: 'It is outdated',
        b: 'It is unproven',
        c: 'Its terms disputed',
        e: 'It is proprietary',
        mmr: 350,
        tags: ['Consistency & Its Price', 'CAP Critique'],
        explanation: 'CAP\'s definitions are ambiguous and its formalisation contested enough that its usefulness as a ' +
            'practical reasoning tool is disputed. The theorem is proven under its own definitions; the dispute is about ' +
            'whether those definitions describe the systems people apply it to. That is a critique of the framing rather ' +
            'than a claim that the trade-off is not real.'
    },
    {
        setup: 'Your contention is low and you move from read committed to snapshot isolation.',
        question: 'What does the inversion require?',
        a: 'Any configuration',
        b: 'Low contention',
        c: 'High contention',
        e: 'Single-region clusters',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'The region where snapshot isolation produces more integrity violations than multi-version read ' +
            'committed is identified by multiprogramming level and contention frequency. It is a corner of the ' +
            'configuration space rather than a general reversal, so a low-contention system is unlikely to be in it. That ' +
            'is an argument for measuring rather than for assuming either direction.'
    },
    {
        setup: 'You want serializable guarantees and cannot afford serializable performance.',
        question: 'What should you investigate?',
        a: 'Vendor extensions',
        b: 'Custom locking',
        c: 'Robustness results',
        e: 'Longer timeouts',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'For a fixed set of transaction programs, read committed can provide the same guarantees as ' +
            'serializability, because not every anomaly the weaker level permits can be realised by those programs. That ' +
            'is a free lunch where it applies and it has to be established for your specific programs, which is what makes ' +
            'it an investigation rather than a setting.'
    },
    {
        setup: 'A pattern helps one developer on your team and hinders another on the same task.',
        question: 'What tells them apart?',
        a: 'Their seniority',
        b: 'Their language',
        c: 'Their pattern knowledge',
        e: 'Their tenure',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'A joint replication across four universities found Decorator preferable to the simpler solution for ' +
            'developers with at least some prior knowledge of the pattern, and Abstract Factory requiring more knowledge ' +
            'still. The moderator identified was knowledge of the specific pattern, which is not the same thing as ' +
            'seniority or as time on the team.'
    },
    {
        setup: 'Your team asks whether the pattern literature settles the question for your codebase.',
        question: 'What does the mapping show?',
        a: 'It settles it',
        b: 'It nearly does',
        c: 'It cannot',
        e: 'It reverses it',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Evidence Limits'],
        explanation: 'A systematic mapping of the 23 catalogued patterns found no firm support for any of the general ' +
            'claims made for them, drawing on ten papers describing eleven formal experiments. Thin evidence is not ' +
            'contrary evidence. What it means is that the literature cannot decide the question for a specific codebase, ' +
            'and the decision has to be made on the problem in front of you.'
    },
    {
        setup: 'You have mapped which components in your system are the tightly coupled ones.',
        question: 'What does that map predict?',
        a: 'Defect severity',
        b: 'Release frequency',
        c: 'Maintenance cost',
        e: 'Review duration',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Maintenance Cost'],
        explanation: 'Tightly coupled components cost significantly more to maintain than loosely coupled ones, and a ' +
            'small number of components generate a large proportion of total maintenance cost. The relationship measured ' +
            'is with maintenance effort rather than with how often something breaks or how long a review takes, so that is ' +
            'the quantity the map can be used to forecast.'
    },
    {
        setup: 'You must choose between two candidate refactorings in differently shaped subsystems.',
        question: 'What is worth comparing?',
        a: 'The line counts',
        b: 'The commit counts',
        c: 'The available benefit',
        e: 'The author counts',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Refactoring Payoff'],
        explanation: 'The maintenance benefit available from refactoring depends on the shape of the existing ' +
            'architecture and differs sharply between hierarchical and core-periphery designs. Equal effort in two ' +
            'differently shaped subsystems does not buy equal improvement, so the comparison that matters is the benefit ' +
            'available in each rather than the size of either.'
    },
    {
        setup: 'Your team dismisses a smell report because the flagged files are simply the biggest ones.',
        question: 'What does that dismissal miss?',
        a: 'Size is unrelated',
        b: 'Smells are cosmetic',
        c: 'Both raise co-change',
        e: 'Reports are random',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Architectural Smells'],
        explanation: 'Files carrying architectural smells co-change more frequently than clean files, and the effect ' +
            'strengthens as the files grow larger. Size and smells are therefore both real contributors rather than one ' +
            'explaining the other away. Dismissing the report because the files are large discards the interaction that ' +
            'made those files the expensive ones.'
    },
    {
        setup: 'You want to catch architectural erosion before it needs an expensive remediation.',
        question: 'Which practice is already running?',
        a: 'Static analysis',
        b: 'Load testing',
        c: 'Code review',
        e: 'Incident review',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Erosion Symptoms'],
        explanation: 'Erosion symptoms surface in code review discussions, most often as architectural violation, ' +
            'duplicate functionality and cyclic dependency, and most reviews that identify one lead to its removal. The ' +
            'practice is already in place in most teams and costs nothing extra, which makes it the cheapest detector ' +
            'available before any tooling is bought.'
    },
    {
        setup: 'You want to know which module will decay next and your issue tracker looks quiet.',
        question: 'What can still forecast it?',
        a: 'Ticket volume',
        b: 'Release cadence',
        c: 'Architectural metrics',
        e: 'Team surveys',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Forecasting Decay'],
        explanation: 'Models built from structural and semantic architectural views together with architectural metrics ' +
            'predicted low architectural quality with high performance, including decay that appeared suddenly in a ' +
            'module. Sudden decay is exactly the case a quiet tracker misses, because the tracker records what has ' +
            'already gone wrong rather than what the structure implies.'
    },
    {
        setup: 'Your ten-year-old system gets another modularity improvement and the return feels smaller.',
        question: 'What does the evidence report?',
        a: 'You measured wrongly',
        b: 'The return holds',
        c: 'The antidote weakens',
        e: 'The return grows',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'System Atrophy'],
        explanation: 'Little increments in modularity are a powerful antidote to atrophy, and the antidote gradually loses ' +
            'its potency as a system ages further. The diminishing return is the finding rather than a measurement error. ' +
            'It is also the basis for the authors\' conclusion that organisations must plan to phase such systems out ' +
            'rather than expect maintenance to hold forever.'
    },
    {
        setup: 'You keep spare instances warm and want to know what that policy is buying.',
        question: 'What does the churn cost?',
        a: 'Only memory',
        b: 'Only network',
        c: 'Memory and CPU',
        e: 'Only storage',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Serverless'],
        explanation: 'Serverless systems exhibit computational overhead from instance churn equivalent to 10 to 40 percent ' +
            'of the CPU cycles spent handling requests, alongside memory allocation two to ten times what is actively ' +
            'used. Both resources are consumed by the scaling policy rather than by the application, which is why tuning ' +
            'the application does not reach either.'
    },
    {
        setup: 'A fault in your metrics pipeline coincides with an unexplained scaling event.',
        question: 'What should you check first?',
        a: 'The scaling thresholds',
        b: 'The instance types',
        c: 'The metric integrity',
        e: 'The billing records',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Autoscaling'],
        explanation: 'Autoscalers depend on accurate performance metrics, and infrastructure faults that corrupt them ' +
            'cause systematic over- or under-provisioning, with horizontal scaling the more susceptible mode near ' +
            'threshold boundaries. Retuning thresholds against corrupted input tunes the response to a signal that was ' +
            'wrong, which is why the input is the first thing to establish.'
    },
    {
        setup: 'Three scaling policies perform alike and you must still choose one to operate.',
        question: 'What ought to decide it?',
        a: 'Published benchmarks',
        b: 'Vendor support',
        c: 'Operational complexity',
        e: 'Author reputation',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Scaling Policies'],
        explanation: 'Three scaling policies of different styles all improved performance in the evaluated scenario with ' +
            'no significant difference between them, and the trade-offs appeared instead in cost, efficiency and ' +
            'complexity. When the dimension you were comparing on cannot separate the candidates, the decision moves to ' +
            'the ones that can, and complexity is the one an operator lives with.'
    },
    {
        setup: 'A board paper lists maintainability, scalability and delivery speed as guaranteed migration outcomes.',
        question: 'Which word is unsupported?',
        a: 'Maintainability',
        b: 'Scalability',
        c: 'Guaranteed',
        e: 'Migration',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Migration Outcomes'],
        explanation: 'Maintainability and scalability are the motivations practitioners consistently report, and few ' +
            'studies assess whether a migration delivered either. The subjects are the right ones and the certainty is ' +
            'what the literature cannot supply. A cohort study also found no velocity difference, so delivery speed is ' +
            'the item with a measured null against it.'
    },
    {
        setup: 'Your DevOps programme is presented as the prerequisite for the microservice programme.',
        question: 'What does the ethnography show?',
        a: 'A necessary link',
        b: 'A sufficient link',
        c: 'A looser link',
        e: 'A reversed link',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'DevOps'],
        explanation: 'A cross-company ethnographic study found the relationship between DevOps adoption and microservice ' +
            'adoption weaker in observed teams than the literature describes. Weaker is not absent and it is a long way ' +
            'from necessary. Sequencing one programme behind the other on this basis buys a delay the evidence does not ' +
            'justify.'
    },
    {
        setup: 'You are told microservices let each team pick a stack and that this is their main benefit.',
        question: 'What does industry data show?',
        a: 'Diversity is common',
        b: 'Diversity is universal',
        c: 'Diversity is rare',
        e: 'Diversity is growing',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Polyglot Persistence'],
        explanation: 'Most industrial microservice systems do not exhibit the technological diversity commonly expected ' +
            'of the style, and very few teams strictly follow the principle that each service may choose its own stack. ' +
            'Mature teams decline it deliberately because multiple languages destroy reuse across services, so the ' +
            'headline benefit is one the practitioners give back.'
    },
    {
        setup: 'A migration proposal cites the size of the codebase as its estimate of the effort.',
        question: 'What does that estimate omit?',
        a: 'The test suite',
        b: 'The documentation',
        c: 'The organisational work',
        e: 'The review load',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Migration Effort'],
        explanation: 'A microservice migration is a long-running organisational change rather than a technical one, and a ' +
            'large share of the work is building supporting infrastructure and changing how software is developed. Lines ' +
            'of code price the part that is easiest to count and leave out the part the case studies describe as ' +
            'dominating the timeline.'
    },
    {
        setup: 'Two of your services are merged because their granularity looked too fine.',
        question: 'What did the merge recover?',
        a: 'Storage capacity',
        b: 'Deployment slots',
        c: 'Communication cost',
        e: 'Licence seats',
        mmr: 350,
        tags: ['Decomposition & Service Boundaries', 'Granularity'],
        explanation: 'Service decoupling benefits modularity and maintenance while significantly increasing ' +
            'communication overhead between processes and machines, which costs performance and scalability. Merging two ' +
            'chatty services recovers that traffic and gives back the independent scaling. Which side of the trade is ' +
            'right depends on whether the pair was the part under load.'
    },
    {
        setup: 'A colleague argues CAP is settled mathematics and cannot be argued with in review.',
        question: 'What is the fair reply?',
        a: 'Wrong proof',
        b: 'Unreal trade',
        c: 'Contested terms',
        e: 'Old result',
        mmr: 350,
        tags: ['Consistency & Its Price', 'CAP Critique'],
        explanation: 'CAP is proven under its own definitions, and those definitions are ambiguous and contested enough ' +
            'that its usefulness as a practical reasoning tool is disputed. The dispute is about whether the terms ' +
            'describe the systems people apply them to, which is a different objection from claiming the theorem or the ' +
            'underlying trade-off is not real.'
    },
    {
        setup: 'Your workload is contended and you must choose between two weak isolation levels.',
        question: 'What decides the safer one?',
        a: 'The level ordering',
        b: 'The vendor advice',
        c: 'Your own measurement',
        e: 'The documentation',
        mmr: 350,
        tags: ['Consistency & Its Price', 'Isolation Levels'],
        explanation: 'In a region of the configuration space identified by multiprogramming level and contention ' +
            'frequency, snapshot isolation produced more integrity violations than multi-version read committed despite ' +
            'sitting higher in the ordering. Contention is exactly the condition that puts a system near that region, so ' +
            'the ordering is the least reliable guide available here.'
    },
    {
        setup: 'You must find the tightly coupled components before the refactoring budget is set.',
        question: 'What will that map predict?',
        a: 'Future defects',
        b: 'Release cadence',
        c: 'Maintenance spend',
        e: 'Review latency',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Maintenance Cost'],
        explanation: 'Tightly coupled components cost significantly more to maintain than loosely coupled ones, and a ' +
            'small number of components generate a large proportion of total maintenance cost. The quantity the studies ' +
            'measured is maintenance effort, so that is what the map forecasts. It is correlational, which is enough to ' +
            'aim a budget and not enough to promise a return.'
    },
    {
        setup: 'A shared database sits behind three services and nobody owns its schema.',
        question: 'Who pays for a change?',
        a: 'The first team',
        b: 'The database team',
        c: 'The three teams',
        e: 'The last team',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Shared Database'],
        explanation: 'Shared databases and poor API design are the debts practitioners most often report in microservice ' +
            'systems, and both create coupling between teams. The cost lands as coordination: every team behind the ' +
            'schema has to agree before any of them can move. That is the coupling the split was supposed to remove, ' +
            'reintroduced underneath it.'
    },
    {
        setup: 'You look for the most mature sub-area of software architecture research.',
        question: 'Which sub-area is that?',
        a: 'Pattern effectiveness',
        b: 'Decomposition tooling',
        c: 'Architecture evaluation',
        e: 'Debt measurement',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Developer Sentiment'],
        explanation: 'Architecture evaluation is among the more mature sub-areas of software architecture research, while most ' +
            'empirical work in the field is case-study based rather than experimental. Maturity here means the methods are ' +
            'settled and repeatable, which is a narrower claim than saying the questions in that sub-area are answered.'
    },
    {
        setup: 'Your codebase mixes patterns your team knows well with patterns nobody has used.',
        question: 'Where will maintenance cost most?',
        a: 'The familiar ones',
        b: 'The oldest ones',
        c: 'The unfamiliar ones',
        e: 'The smallest ones',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Design Patterns'],
        explanation: 'A multi-site replication found the maintenance benefit of Decorator held only for developers with ' +
            'prior knowledge of the pattern, and Abstract Factory required more knowledge still before it beat the ' +
            'simpler solution. Knowledge of the specific pattern is the moderator, so the unfamiliar parts of a codebase ' +
            'are where the pattern tax is actually paid.'
    },
    {
        setup: 'You want the literature to tell you whether patterns will help your particular module.',
        question: 'What can it settle?',
        a: 'The general question',
        b: 'The specific question',
        c: 'Neither question',
        e: 'Both questions',
        mmr: 350,
        tags: ['Coupling & Change Cost', 'Evidence Limits'],
        explanation: 'A systematic mapping of the 23 catalogued patterns found no firm support for any general claim ' +
            'made for them, working from ten papers describing eleven formal experiments. Thin evidence cannot settle the ' +
            'general question, and no literature was ever going to settle the specific one about a module it has never ' +
            'seen.'
    },
    {
        setup: 'Your degradation review names rapid change as the main cause and the pace is fixed.',
        question: 'What is left to change?',
        a: 'The release size',
        b: 'The branch policy',
        c: 'What developers notice',
        e: 'The review count',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Degradation Causes'],
        explanation: 'Rapid evolution, frequent change and a lack of developer awareness are the most commonly reported ' +
            'causes of architectural degradation in open-source systems. With the first two fixed by what the project is ' +
            'for, awareness is the remaining cause, and it is the one that responds to documentation, review focus and ' +
            'making the structure visible.'
    },
    {
        setup: 'Your debt register lists every item with the same assumed interest rate.',
        question: 'What does that register lose?',
        a: 'Its total',
        b: 'Its ownership',
        c: 'Its ordering',
        e: 'Its dates',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Debt Interest'],
        explanation: 'Most architectural debts accrue interest at a stable linear rate while a minority accrue ' +
            'exponentially, and the minority is what makes prioritising worthwhile. A uniform rate preserves the total ' +
            'and destroys the ranking, because under it every repayment order costs the same and the register can no ' +
            'longer say which item to take first.'
    },
    {
        setup: 'You inherit a system whose architectural debt has never been catalogued.',
        question: 'Which task is larger?',
        a: 'Repaying it',
        b: 'Reporting it',
        c: 'Finding it',
        e: 'Prioritising it',
        mmr: 350,
        tags: ['Architectural Debt Over Time', 'Debt Detection'],
        explanation: 'Architectural debt is much harder to detect and far more expensive to remediate than code-level ' +
            'debt, because it propagates through architectural dependencies rather than sitting in one file. Detection is ' +
            'the first difficulty and the one an uncatalogued system presents in full, before any question of what to ' +
            'repay first can be asked.'
    },
    {
        setup: 'Your autoscaler is tuned quarterly and the metrics feeding it are never audited.',
        question: 'What has that left unguarded?',
        a: 'The thresholds',
        b: 'The instance types',
        c: 'The input signal',
        e: 'The billing alerts',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Autoscaling'],
        explanation: 'Autoscaling depends on accurate performance metrics, and infrastructure faults that corrupt them ' +
            'cause systematic over- or under-provisioning, with horizontal scaling the more susceptible mode near ' +
            'threshold boundaries. Tuning the response to a corrupted signal makes the system more confident about a ' +
            'reading it should have distrusted.'
    },
    {
        setup: 'You must cut serverless cost and the largest line is capacity held ready.',
        question: 'What does cutting it return?',
        a: 'Cost and latency',
        b: 'Cost and throughput',
        c: 'Cost, at latency',
        e: 'Cost and reliability',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Serverless'],
        explanation: 'Reducing the overheads of serverless autoscaling typically results in significant performance ' +
            'degradation in current systems. The churn and the memory held above what is used are buying readiness, so ' +
            'removing them returns the money and takes the readiness with it. The authors read this as a call for better ' +
            'policies rather than as a reason to accept the bill.'
    },
    {
        setup: 'Your provider quotes a lower price for the same availability than a competitor.',
        question: 'What is most likely different?',
        a: 'The uptime record',
        b: 'The hardware age',
        c: 'The contract terms',
        e: 'The support hours',
        mmr: 350,
        tags: ['Scaling & Resource Cost', 'Cloud Cost'],
        explanation: 'Cloud enterprises often offer different cloud service costs for equivalent service level agreements ' +
            'depending on contract type, virtual machine type, autoscaling configuration and incoming workload. The ' +
            'availability figure is identical by construction, so the difference sits in how the capacity is bought ' +
            'rather than in what is being promised.'
    }
];
exports.default = staffQuestions;
