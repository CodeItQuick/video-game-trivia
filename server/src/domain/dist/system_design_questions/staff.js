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
    }
];
exports.default = staffQuestions;
