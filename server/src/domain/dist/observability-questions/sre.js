"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sreQuestions = [
    {
        question: 'What are the four golden signals?',
        a: 'CPU, memory, disk, network',
        b: 'Uptime, errors, cost, deploys',
        c: 'Latency, traffic, errors, saturation',
        e: 'Availability, durability, latency, throughput',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Golden Signals'],
        explanation: 'Latency, traffic, errors and saturation are the Google SRE set, chosen because between them ' +
            'they cover almost every user-visible failure of a request-serving system. The USE method, meaning ' +
            'utilisation, saturation and errors, is the resource-oriented counterpart, and RED is request-oriented.'
    },
    {
        setup: 'Latency looks fine at p50 and terrible at p99, and the service fans out to ten backends per request.',
        question: 'What explains it?',
        a: 'The p99 measurement is unreliable at this rate of requests',
        b: 'One of the ten backends behind it is down',
        c: 'Tail amplification: waiting on the slowest of ten makes rare slowness common',
        e: 'Clock skew between the ten backends handling the request',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Tail Latency'],
        explanation: 'If each backend is slow 1% of the time, a request touching ten of them is slow about 10% of the ' +
            'time, so the tail of the whole is far worse than the tail of any part. Hedged requests, or reducing the ' +
            'fan-out, attack it directly. Adding capacity to a healthy backend does not.'
    },
    {
        question: 'What does burn-rate alerting improve on a simple SLO threshold?',
        a: 'It removes the need to define an error budget first',
        b: 'It alerts sooner on every kind of failure there is',
        c: 'It pages fast for a budget burning quickly, slowly for a leak',
        e: 'It is considerably easier to configure and to maintain',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Burn Rate'],
        explanation: 'Alerting on the rate of budget consumption over multiple windows separates "we will be out in ' +
            'an hour" from "we will be out in three weeks", so the first pages and the second files a ticket. A ' +
            'single threshold either fires too late on a catastrophe or too often on a slow drift.'
    },
    {
        setup: 'A postmortem names an engineer who ran the wrong command.',
        question: 'What is the problem with that finding?',
        a: 'It should be kept confidential within the responding team',
        b: 'It is not the root cause, since there is always one deeper',
        c: 'It stops at a person, when the question is what allowed it',
        e: 'It belongs in the timeline rather than in the findings',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Blameless Review'],
        explanation: 'Blameless practice is not politeness, it is a search strategy: naming the person ends the ' +
            'investigation, while asking why the command was available, unconfirmed and irreversible produces changes ' +
            'that hold when the next person is tired. It also determines whether anyone reports the next one ' +
            'honestly.'
    },
    {
        question: 'What is exemplar support in a metrics system for?',
        a: 'Showing example dashboards alongside the metric being recorded',
        b: 'Sampling the metrics in order to reduce the storage cost',
        c: 'Attaching a trace id to a bucket, so a spike leads back',
        e: 'Generating synthetic traffic so that the metric stays populated',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Exemplars'],
        explanation: 'A latency histogram tells you the p99 got worse and nothing about which requests; an exemplar ' +
            'carries a trace id from a bucket so one click moves from the aggregate to a concrete slow request. It is ' +
            'the join between the two pillars that is otherwise done by guessing at timestamps.'
    },
    {
        setup: 'Log volume grows faster than traffic after a new release.',
        question: 'What is the likely cause worth checking first?',
        a: 'The log format was changed in the new release',
        b: 'The retention window was extended at about the same time',
        c: 'An error on a path that now retries, so failures log repeatedly',
        e: 'The clock on the logging host changed without warning',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Log Volume'],
        explanation: 'Volume growing superlinearly with traffic usually means an amplifier: a retry loop logging every ' +
            'attempt, or an error logged at several layers as it propagates. It is also a signal worth alerting on, ' +
            'because the same amplification is often the thing hurting the dependency.'
    },
    {
        question: 'Why is availability a poor SLI on its own?',
        a: 'It cannot be measured accurately enough to alert on',
        b: 'It changes too slowly to be a useful signal',
        c: 'A service can answer everything and still be slow or wrong',
        e: 'It only applies to hardware rather than to services',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'SLI Choice'],
        explanation: 'Up-or-down was a reasonable summary when failure meant a machine off, and it hides brownouts, ' +
            'timeouts and wrong answers, which is how services actually fail now. Defining availability as the ' +
            'proportion of requests served correctly and within a latency bound folds the useful parts back in.'
    },
    {
        setup: 'An outage was detected by a customer twenty minutes before any alert fired.',
        question: 'What is the most useful action item?',
        a: 'Apologise to the customer who reported the outage',
        b: 'Add more dashboards covering the affected service',
        c: 'Find the signal that moved first and alert on it',
        e: 'Reduce the alert thresholds across the board immediately',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Detection'],
        explanation: 'Time to detect is a measurable property you can improve, and the data to improve it is already ' +
            'in the incident: something moved before the customer noticed. Lowering every threshold buys detection ' +
            'with noise, which costs you the next detection. Dashboards do not page.'
    },
    {
        question: 'Why prefer structured events over metrics plus logs?',
        a: 'Events are cheaper to store than metrics and logs',
        b: 'Metrics cannot be aggregated across service instances reliably',
        c: 'One wide event per request keeps the correlations pre-aggregation destroys',
        e: 'Events replace tracing entirely in a modern stack',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Wide Events'],
        explanation: 'A metric decides at write time which dimensions matter, so a question crossing two unplanned ' +
            'dimensions cannot be answered afterwards at any price. A wide event keeps the fields together and ' +
            'aggregates at read time. It is more expensive to store and query, which is the honest half of the ' +
            'argument.'
    },
    {
        setup: 'Two services disagree about when an event happened, by four seconds.',
        question: 'What should you not do?',
        a: 'Check NTP on both hosts',
        b: 'Use a monotonic clock for durations',
        c: 'Order the events by their wall-clock timestamps',
        e: 'Propagate a trace context between them',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Clock Skew'],
        explanation: 'Wall clocks on different machines drift and jump, so cross-host ordering by timestamp will ' +
            'sometimes tell you the effect preceded the cause. Causal ordering comes from propagated context, meaning ' +
            'parent and child spans, and durations should come from a monotonic clock that no NTP correction moves ' +
            'backwards.'
    },
    {
        setup: 'Distributed tracing has been on the roadmap for three years and is still not adopted.',
        question: 'What is the most likely reason?',
        a: 'The tooling has been too expensive to license so far',
        b: 'The teams could never agree on a single vendor',
        c: 'Every component must be changed to propagate context before anything works',
        e: 'The traces produced far too much data to store',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Adoption'],
        explanation: 'Requiring every component to be instrumented to add and propagate trace headers is repeatedly ' +
            'named as what has slowed tracing adoption, and it is the motivation behind the work on reconstructing ' +
            'traces without application changes. A capability that only pays off once everyone has done their part ' +
            'stalls at the first team that does not.'
    },
    {
        setup: 'You have good tooling, good dashboards, and still cannot answer questions during incidents.',
        question: 'What is the likely missing piece?',
        a: 'A more capable query language over the existing data',
        b: 'Higher retention on the metrics store than today',
        c: 'An owner for the practice, since observability is also organisational',
        e: 'More engineers carrying the on-call rota each week',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Ownership'],
        explanation: 'Interviews with software professionals about observability of distributed systems surfaced a ' +
            'strong need for an organisational concept, meaning strategy, roles and responsibilities, alongside the ' +
            'technical challenges. The same study found the perceived importance of the topic differs between ' +
            'management and developers, which is how the ownership gap survives.'
    },
    {
        setup: 'Where developers log turns out to be predictable from the surrounding code.',
        question: 'What does that predictability tell you?',
        a: 'That logging decisions are essentially arbitrary in practice',
        b: 'That log placement could be fully automated today',
        c: 'That there are shared conventions nobody has written down',
        e: 'That most of the logging in the file is redundant',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Conventions'],
        explanation: 'Models trained on two large industrial systems predicted where a logging statement belongs ' +
            'with high accuracy. That regularity exists despite developers reporting no shared guideline, which ' +
            'means the convention is real and tacit. Predictable is not the same as correct, so the finding is ' +
            'about consistency rather than quality.'
    },
    {
        question: 'Why can a monitoring store hold recent data in memory?',
        a: 'Because monitoring data volumes are smaller than they appear',
        b: 'Because it discards anything older than about an hour',
        c: 'Because timestamp and value encodings compress it around tenfold',
        e: 'Because it stores only aggregates rather than raw points',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Compression'],
        explanation: 'Encoding timestamps as deltas of deltas and values as exclusive-or against the previous point ' +
            'reduced one production monitoring store by roughly ten times, which is what made an in-memory design ' +
            'affordable. The gain comes from monitoring data being highly repetitive, not from general-purpose ' +
            'compression being applied harder.'
    },
    {
        question: 'Why avoid a strong general-purpose compressor for time series?',
        a: 'General compressors cannot handle floating point values well',
        b: 'The compression ratios are worse than specialised ones',
        c: 'The computational cost cannot be absorbed at ingest rate',
        e: 'They break the ability to query compressed data',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Ingest'],
        explanation: 'General-purpose algorithms would shrink the data effectively, and the overhead they impose is ' +
            'incompatible with the ingestion rates these systems accept. That constraint is what produced a family ' +
            'of streaming encodings tuned for time series specifically, trading some ratio for speed at write time.'
    },
    {
        setup: 'Your team collects every signal it can, on the grounds that you cannot know what you will need.',
        question: 'What does the evidence say about that position?',
        a: 'It is correct, since missing data cannot be recovered',
        b: 'It is correct for logs but not for metrics',
        c: 'Selective collection has cut volume drastically without hurting diagnosis',
        e: 'It is untested, so either position is defensible',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Selective Collection'],
        explanation: 'Collecting indiscriminately is documented as a real practice driven by fear of missing out. ' +
            'Systems that collect selectively, by which component is unhealthy and at what granularity, have cut ' +
            'log volume by as much as 95 percent while preserving quality for downstream diagnosis. The default is ' +
            'expensive and it is not the safe choice it looks like.'
    },
    {
        setup: 'You want every request traced and cannot afford to store every trace.',
        question: 'What is the way out without dropping any requests?',
        a: 'Sampling harder and accepting the loss of detail',
        b: 'Compressing the traces once they have been written',
        c: 'Separating what traces share from what varies, storing each once',
        e: 'Keeping traces only for the requests that failed',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Trace Volume'],
        explanation: 'Treating traces as common patterns plus variable parameters lets a framework capture every ' +
            'request while cutting stored volume to a few percent of the original. The keep-or-discard framing is ' +
            'what forces the trade-off, and it is not the only framing available.'
    },
    {
        question: 'What do tail-based trace samplers typically fail to optimise?',
        a: 'The latency added by making the sampling decision',
        b: 'The storage cost of the traces that are retained',
        c: 'Whether the retained set as a whole is balanced and comprehensive',
        e: 'The accuracy of anomaly detection applied to each trace',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Sample Quality'],
        explanation: 'Tail-based sampling judges each trace on its own content, which leaves the properties of the ' +
            'resulting collection unmanaged. Comprehensiveness, balance and consistency belong to the sample rather ' +
            'than to any trace in it, and a set made entirely of anomalies has no baseline to compare against.'
    },
    {
        setup: 'You have removed every slow code path you can find and the tail is still bad.',
        question: 'Where else should you look?',
        a: 'At the network between the client and the server',
        b: 'At the garbage collector and nothing else',
        c: 'At the operating system and hardware, which add their own tail',
        e: 'At the configuration of the load balancer in front',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Tail Sources'],
        explanation: 'Fine-grained measurement of servers under Linux attributes tail latency to background process ' +
            'interference, request reordering from scheduling, interrupt routing, CPU power saving and NUMA effects ' +
            'together. Systematically removing them moved one service from a millisecond-scale 99.9th percentile to ' +
            'a microsecond-scale one.'
    },
    {
        question: 'What do you give up by tightening a tail objective?',
        a: 'Nothing at all, if the code is efficient enough',
        b: 'Only the engineering time spent getting there',
        c: 'Throughput or energy, since the three trade against each other',
        e: 'Availability, which has to be relaxed in exchange',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Trade-offs'],
        explanation: 'Server measurements show explicit trade-offs between throughput, energy and tail latency. A ' +
            'tighter tail is bought with headroom, with power settings that keep cores responsive, or with both. ' +
            'An objective set without naming what pays for it is a target that someone else will have to fund.'
    },
    {
        question: 'How do you check an objective is achievable beforehand?',
        a: 'By running the service at expected load for a week',
        b: 'By checking what comparable competitors publish for theirs',
        c: 'By modelling the queueing behaviour, which bounds what is achievable',
        e: 'By measuring the median and multiplying by a safety factor',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Feasibility'],
        explanation: 'Queueing-theoretic models give a bound on what a system with a given service-time ' +
            'distribution can achieve at a given utilisation, which is a cheaper check than discovering the limit ' +
            'in production. The model is a ceiling rather than a prediction, so beating it is not the goal and ' +
            'promising past it is a mistake.'
    },
    {
        setup: 'A vendor reports an excellent detection score on your workload.',
        question: 'What should you check first?',
        a: 'Whether the score was computed on your data',
        b: 'Whether the model can run within your latency budget',
        c: 'Whether the metric they used can be inflated by randomness',
        e: 'Whether the model was trained on labelled anomalies',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Metrics'],
        explanation: 'Comparisons of anomaly-detection evaluation metrics find several widely used ones, including ' +
            'some standard in the field, have limited resistance to random-score inflation. A strong number under ' +
            'such a metric does not establish that the detector found anything, which makes the metric the first ' +
            'thing to interrogate.'
    },
    {
        setup: 'A team replaces its static thresholds with a machine-learning detector and trust gets worse.',
        question: 'What explains the drop in trust?',
        a: 'The model was trained on too little data',
        b: 'Static thresholds were better suited to the workload',
        c: 'The alerts stopped being explainable, so operators could not judge',
        e: 'The detector was tuned to too high a sensitivity',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Interpretability'],
        explanation: 'One reported production experience found static thresholds caused overwhelming fatigue and ' +
            'that machine-learning pilots proved uninterpretable, with trust restored only by simple rules against ' +
            'a seasonal baseline. An alert a responder cannot reason about is a page they will learn to dismiss, ' +
            'however accurate it is.'
    },
    {
        question: 'What does the evidence say drives burnout in software?',
        a: 'The number of pages received out of hours',
        b: 'The size of the on-call rota in each team',
        c: 'Organisational factors like culture, belonging and role clarity',
        e: 'The complexity of the systems the team is supporting',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Burnout'],
        explanation: 'Large studies of developer burnout, one across 3,281 engineers and one across more than ' +
            '13,000, find organisational culture, climate for learning, belonging and inclusiveness predicting work ' +
            'satisfaction and reduced burnout. Paging load is a plausible contributor that these studies did not ' +
            'measure, which is a gap rather than a refutation.'
    },
    {
        question: 'What is known about which on-call fatigue strategies actually work?',
        a: 'Shorter rotations are established as the most effective',
        b: 'Follow-the-sun rotas are established as the most effective',
        c: 'Very little beyond hours limits, which can shift load elsewhere',
        e: 'Compensating time off is established as the most effective',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Evidence Gaps'],
        explanation: 'A systematic review of on-call fatigue management across occupations found seventeen studies ' +
            'in total, most about prescriptive hours limits. Those limits generally reduced fatigue and often ' +
            'increased workload elsewhere, which may raise overall risk. Training and protected rest had some ' +
            'support. Most of what teams do here is untested.'
    },
    {
        setup: 'Your incident taxonomy has eight categories, agreed by the team two years ago.',
        question: 'What is the likely problem with it?',
        a: 'Eight categories is too few to be useful',
        b: 'It should be replaced every year regardless of use',
        c: 'An ad hoc taxonomy will not span the factors causing incidents',
        e: 'Categories should be per-service rather than shared across teams',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Taxonomy'],
        explanation: 'Analysis of thousands of production incidents across hundreds of services found ad hoc ' +
            'root-cause taxonomies failing to reflect the diversity of contributing factors, which is what pushed ' +
            'that work toward a hierarchical scheme derived from the incidents themselves. A taxonomy invented in a ' +
            'meeting encodes what the room could think of.'
    },
    {
        question: 'What does research find about how teams learn from failure?',
        a: 'It is well structured wherever postmortems are mandatory',
        b: 'It works well in high-reliability organisations at least',
        c: 'It is largely informal, even where failure is catastrophic',
        e: 'It has been replaced by automated incident analysis',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Learning'],
        explanation: 'Interviews at a national space research centre and other high-reliability organisations found ' +
            'failure learning informal, ad hoc and inconsistently integrated into the development lifecycle, with ' +
            'recurring failures persisting where no structured process existed. Time pressure, staff turnover and ' +
            'scattered documentation were the named causes.'
    },
    {
        setup: 'Only your severity-one incidents get a full written review.',
        question: 'What does that do to your view of failure?',
        a: 'Nothing, severe incidents are the ones that matter',
        b: 'It understates the total cost of incidents',
        c: 'It skews which fault patterns you believe are common',
        e: 'It makes the reviews more accurate by focusing effort',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Sampling Bias'],
        explanation: 'Manual labelling of only the most severe incidents gives a skewed picture of fault patterns, ' +
            'and labelling at full volume across thousands of incidents surfaced trends the severe-only sample ' +
            'missed. The incidents you do not write up are still telling you something about where the system is ' +
            'weak.'
    },
    {
        setup: 'Two subsystems of one project log at wildly different densities and levels.',
        question: 'What should you conclude about the project?',
        a: 'One subsystem is far more critical than the other',
        b: 'One subsystem was written much more recently',
        c: 'There is no shared criterion, only individual judgement',
        e: 'The logging library changed between the two',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Consistency'],
        explanation: 'Kernel subsystems vary sharply in logging density and level with no apparent reason, and the ' +
            'same inconsistency appears across dozens of open-source projects. What stays consistent is the choice ' +
            'of what context to log, so developers agree on what matters and disagree on how loudly to say it.'
    },
    {
        setup: 'Practitioners ask about logging library configuration and dependency conflicts.',
        question: 'What does the literature offer them?',
        a: 'A well developed body of configuration guidance',
        b: 'Guidance drawn from a few industrial case studies',
        c: 'Almost nothing, since research targets analysis instead',
        e: 'Contradictory advice from competing research groups',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Research Gap'],
        explanation: 'A review pairing 204 papers against more than twenty thousand practitioner questions found five ' +
            'of seven high-level topics people actually ask about, including library configuration and handling the ' +
            'files, uncovered by the literature. Most of the research addresses preprocessing logs after they exist.'
    },
    {
        setup: 'Engineers say observability work is urgent and it never reaches the roadmap.',
        question: 'What is the most useful way to read that?',
        a: 'The engineers have not made a strong enough case',
        b: 'The work is genuinely lower value than it feels',
        c: 'A perception gap that practitioners report as a barrier',
        e: 'A budgeting problem that will resolve next cycle',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Organisation'],
        explanation: 'Interview studies record a discrepancy in perceived importance between management and ' +
            'developers, and a separate industrial survey found decision-makers not treating monitoring as a key ' +
            'asset even where downtime tracks how well it is automated. Naming it as a known pattern is more useful ' +
            'than relitigating the pitch.'
    },
    {
        setup: 'A team keeps fewer metrics at a lower frequency than they would like.',
        question: 'What forced that trade?',
        a: 'The ingest limit imposed by their vendor contract',
        b: 'The cost of storing points over long windows',
        c: 'Query time rising with the count of distinct series',
        e: 'The scrape interval their agent is able to support',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Series Count'],
        explanation: 'Access time in a time-series store rises with data cardinality and the number of measurements, ' +
            'which historically forced teams to keep few metrics at low frequency to hold queries within acceptable ' +
            'bounds. The constraint is the read path, not the write path, which is why buying storage does not fix ' +
            'it.'
    },
    {
        setup: 'Your compression ratio varies widely across blocks of the same metric stream.',
        question: 'What does that suggest doing?',
        a: 'Choose the algorithm that wins on average overall',
        b: 'Normalise the data before it reaches the compressor',
        c: 'Pick the compressor for each block from its shape',
        e: 'Increase the block size until the variation smooths',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Adaptive Encoding'],
        explanation: 'Application monitoring data is highly repetitive and unevenly so. A lightweight heuristic ' +
            'choosing a compressor per block from its statistical profile came within about two percent of optimal ' +
            'and beat the best single algorithm, at negligible overhead. The variation is the signal, not noise to ' +
            'be smoothed.'
    },
    {
        setup: 'A metric is scraped every second and its underlying value changes hourly.',
        question: 'What is the collection interval costing you?',
        a: 'Nothing, since the extra points compress away',
        b: 'Only storage, because the query cost is unchanged',
        c: 'Collection and storage for points carrying no information',
        e: 'Accuracy, because oversampling introduces aliasing',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Sampling Rate'],
        explanation: 'Treating monitored signals as sampled time series lets sampling theory say when an interval is ' +
            'finer than the signal needs. Analysis of production datacenter measurement systems on that basis found ' +
            'large savings available, because a sample identical to the last one answers nothing new.'
    },
    {
        setup: 'A quality initiative proposes reducing logging in the most defect-prone files.',
        question: 'What does the evidence say about that?',
        a: 'It should reduce defects by simplifying those files',
        b: 'It has no measurable effect on defect density',
        c: 'It removes the marks of where developers were worried',
        e: 'It helps only where the logging is unstructured',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Correlation'],
        explanation: 'Heavily logged files do carry more post-release defects, and the authors are explicit that ' +
            'removing logs is not the lever. Developers log where they have concerns, so the correlation points ' +
            'those files toward inspection and testing. Acting on it backwards costs you the diagnostics and keeps ' +
            'the defects.'
    },
    {
        setup: 'You need to cut trace storage without losing the traces that explain failures.',
        question: 'What unit should the decision work on?',
        a: 'The whole trace, kept or discarded as one',
        b: 'The service, tracing some and not others',
        c: 'The span, keeping structure while dropping detail',
        e: 'The time window, sampling heavily outside peaks',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Span Sampling'],
        explanation: 'Sampling at the span level while preserving trace structure cut stored volume by about 81 ' +
            'percent while retaining around 98 percent of faulty spans, beating trace-level methods and improving ' +
            'downstream root cause analysis. Changing the unit of the decision, rather than the rate, is what moved ' +
            'the trade-off.'
    },
    {
        setup: 'A team with strong debugging habits is given tracing and visualisation tools.',
        question: 'What does the evidence predict?',
        a: 'The tools will be abandoned within a few months',
        b: 'Debugging time will be unchanged until habits change',
        c: 'Their existing practice measurably improves with them',
        e: 'The tools will mostly replace what they did before',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Adoption'],
        explanation: 'An empirical study using a benchmark microservice system with replicated industrial faults ' +
            'found that current industrial debugging practice improves when proper tracing and visualisation are ' +
            'introduced. The effect is additive: the tools raise what existing skill can reach rather than ' +
            'substituting for it.'
    },
    {
        setup: 'A service is at moderate load and its tail latency is already poor.',
        question: 'What does that pattern usually indicate?',
        a: 'The hardware is undersized for the workload',
        b: 'A dependency is intermittently timing out',
        c: 'Service-time disparity is magnifying rare hiccups',
        e: 'The percentile is being computed over too short a window',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Queueing'],
        explanation: 'Under a high-disparity service-time distribution, queueing effects magnify rare hiccups ' +
            'dramatically and produce a bad tail even at modest load. Most of what is measured in the tail is ' +
            'ordinary work that waited behind something slow, so load alone does not explain it away.'
    },
    {
        setup: 'A vendor benchmark reports a tail latency far better than you can reproduce.',
        question: 'What should you examine first?',
        a: 'Whether their hardware matched the specification',
        b: 'Whether they warmed the system before measuring',
        c: 'How the load was generated and the results aggregated',
        e: 'Whether the workload matched your traffic mix',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Measurement'],
        explanation: 'Work on statistically rigorous tail measurement identifies load-tester design, inaccurate ' +
            'aggregation and improper attribution as recurring faults that produce misleading conclusions. Those ' +
            'are properties of the measurement rather than of the system, and they are rarely reported in enough ' +
            'detail to check.'
    },
    {
        setup: 'A team sets its objective on document completion time because it is easy to collect.',
        question: 'What have they accepted by doing so?',
        a: 'A metric that will be hard to compare over time',
        b: 'A metric that cannot be measured in the field',
        c: 'A known gap between the number and the experience',
        e: 'A metric that penalises slow client devices unfairly',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Proxy Metrics'],
        explanation: 'The web performance literature states the trade-off plainly: metrics like document completion ' +
            'are simple and knowingly inaccurate as proxies for experience, while the better-correlated ones are ' +
            'complex enough to be confined to lab settings. Choosing the cheap number is a decision about fidelity.'
    },
    {
        setup: 'The same alert fires four times during one shift for the same underlying issue.',
        question: 'What does the evidence predict about responses?',
        a: 'Response quality stays constant across the four',
        b: 'Response improves as the responder gains context',
        c: 'Acceptance falls with each repeat within the period',
        e: 'Only the fourth is likely to be acted on properly',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Repetition'],
        explanation: 'In clinical decision support, acceptance dropped about 30 percent for each additional alert in ' +
            'the same encounter, and repeats rather than elapsed time drove it. That setting is not a paging rota, ' +
            'so the transfer is plausible rather than established, and the mechanism is worth knowing either way.'
    },
    {
        setup: 'A director proposes reducing burnout by capping pages per engineer per week.',
        question: 'What does the measured evidence support?',
        a: 'The cap directly, since paging drives burnout',
        b: 'The cap, but only for services with poor alerting',
        c: 'Nothing directly, since paging load has not been measured',
        e: 'The opposite, since caps shift work to fewer people',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Burnout'],
        explanation: 'Large studies of developer burnout find organisational culture, climate for learning, ' +
            'belonging and role clarity predicting it, across thousands of engineers. None isolates paging volume. ' +
            'The cap may well help, and the honest framing is that it is an experiment rather than a finding.'
    },
    {
        setup: 'A detector scores well per timestamp and your responders say it is unusable.',
        question: 'What most likely explains both being true?',
        a: 'The responders have not been trained on it',
        b: 'The detector is tuned to the wrong sensitivity',
        c: 'It fragments one incident into many separate alerts',
        e: 'The scores are computed on a stale training set',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Event Level'],
        explanation: 'Point-level accuracy does not imply event-level detection. A detector can score well on ' +
            'individual points while splitting one incident into a stream of alerts or missing its onset, and ' +
            'threshold choice with minimum-duration filtering changes that substantially without touching the ' +
            'model.'
    },
    {
        setup: 'An organisation where failure is catastrophic has no written process for learning from it.',
        question: 'How unusual is that?',
        a: 'Very, such organisations are the most rigorous',
        b: 'Unusual, though common in commercial software',
        c: 'Common, even where the consequences are severe',
        e: 'Impossible, since regulation would require one',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Learning'],
        explanation: 'Interviews at a national space research centre and other high-reliability organisations found ' +
            'failure learning informal, ad hoc and inconsistently integrated into the lifecycle, with recurring ' +
            'failures persisting where no structured process existed. Time pressure, turnover and scattered ' +
            'documentation were the reasons given.'
    },
    {
        setup: 'Your postmortem process is mature and the same class of failure keeps recurring.',
        question: 'What does that tell you about the process?',
        a: 'It is being applied to the wrong incidents',
        b: 'The action items are not detailed enough',
        c: 'Producing lessons and applying them are different things',
        e: 'The reviews are happening too long after the event',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Follow-through'],
        explanation: 'Research into how teams learn from failure found that turning what was learned into an actual ' +
            'reliability improvement is not straightforward, and that an established postmortem process does not by ' +
            'itself achieve it. The gap sits between the write-up and the change, which is where nobody owns the ' +
            'work.'
    },
    {
        setup: 'You need visibility across services that no team will instrument this quarter.',
        question: 'What can you still get?',
        a: 'Nothing meaningful without application instrumentation',
        b: 'Only infrastructure metrics from the host agents',
        c: 'Where time goes between services, from the network',
        e: 'Only aggregate error rates at the ingress layer',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Instrumentation Cost'],
        explanation: 'A network-level tracing framework needing no application changes located over seventy critical ' +
            'performance anomalies across more than twenty-six companies and cut troubleshooting from hours to ' +
            'minutes. It cannot see inside the application, which bounds it, and the boundary is further out than ' +
            'most teams assume.'
    },
    {
        setup: 'A new logging convention is agreed and the first version of each line still needs editing.',
        question: 'What does that suggest about logging?',
        a: 'The convention was written without enough examples',
        b: 'The reviewers are applying the convention inconsistently',
        c: 'Getting a log line right first time is unusual',
        e: 'The convention conflicts with the logging library',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Iteration'],
        explanation: 'Studies of logging practice across large open-source projects find developers frequently not ' +
            'getting log messages right in their first attempt and spending significant later effort modifying ' +
            'them. A convention shapes the first draft. It does not remove the iteration, which is why review of ' +
            'log text pays.'
    },
    {
        setup: 'Most of the logging churn in your repository is rewording rather than new statements.',
        question: 'How should you read that ratio?',
        a: 'As churn that a linter could remove entirely',
        b: 'As evidence the logging was written carelessly',
        c: 'As the normal balance found in other projects',
        e: 'As a sign the logging is being kept in sync with features',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Maintenance'],
        explanation: 'A replication across 21 Apache projects found a higher share of logging changes were quality ' +
            'edits, meaning formatting, style and spelling, than were co-changes with the features they describe. ' +
            'That is the observed shape of maintaining logs rather than a symptom of a careless codebase.'
    },
    {
        setup: 'You want to justify a log analysis tool by pointing at published results.',
        question: 'What should you check about those results?',
        a: 'Whether the tool is still actively maintained',
        b: 'Whether the datasets are publicly available',
        c: 'Whether anything like your setting was evaluated',
        e: 'Whether the baseline it beat was a strong one',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Transfer'],
        explanation: 'A mapping study across 108 papers found an open gap in evaluating log analysis techniques in a ' +
            'DevOps context, and few studies addressing the efficient persistence of log data at all. Results can ' +
            'be sound and still say nothing about the environment where you would deploy them.'
    },
    {
        setup: 'You are designing what a monitoring store keeps at full fidelity.',
        question: 'What should drive that decision?',
        a: 'The retention required by the compliance policy',
        b: 'The resolution the dashboards are configured to show',
        c: 'That recent points carry far more diagnostic value',
        e: 'The write throughput the storage layer can sustain',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Resolution'],
        explanation: 'Production monitoring stores are built on the observation that users emphasise aggregate ' +
            'analysis and that recent points are of much higher value for detecting and diagnosing an ongoing ' +
            'problem. Fidelity is spent where questions are asked, which is close to now.'
    },
    {
        setup: 'A team plans for ten times the metrics they have today.',
        question: 'What should they check about their store first?',
        a: 'Whether the write path can absorb the ingest rate',
        b: 'Whether retention costs scale linearly with volume',
        c: 'How it behaves as the count of distinct metrics grows',
        e: 'Whether the query language supports the new labels',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Scaling'],
        explanation: 'Existing time-series databases are reported to become inefficient once the number of metrics ' +
            'is massive, and again on queries that hit many metrics at once. Ingest throughput is the obvious ' +
            'worry and the read path under high metric counts is where these systems actually degrade.'
    },
    {
        setup: 'You want to cap observability cost without anyone choosing which signals to lose.',
        question: 'What does the research offer?',
        a: 'Uniform sampling applied across every signal type',
        b: 'Tiering by age, with old data moved to cold storage',
        c: 'A per-interval volume budget the system filters against',
        e: 'Deduplication of repeated messages before ingest',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Budgets'],
        explanation: 'Cost-aware logging takes a maximum volume per interval and makes the decision to log against ' +
            'it in two phases, discarding the clearly irrelevant and caching the useful within budget. It moves the ' +
            'choice from a person picking signals to a mechanism enforcing a ceiling.'
    },
    {
        setup: 'A defect model is improved by adding log-related metrics as features.',
        question: 'What does that improvement tell you?',
        a: 'That logging causes the defects it predicts',
        b: 'That the model was previously underspecified',
        c: 'That logging tracks where developers had doubts',
        e: 'That log volume is a proxy for code complexity',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Prediction'],
        explanation: 'Log-related product and process metrics correlated with post-release defects about as strongly ' +
            'as pre-release defect counts and added up to 40 percent explanatory power. The authors read it as ' +
            'developers relaying concern through logs, which makes it a signal about attention rather than a cause.'
    },
    {
        setup: 'You want to know how healthy your logging is before an audit.',
        question: 'What will the defect data not tell you?',
        a: 'How many log statements the codebase contains',
        b: 'Which files have changed their logging recently',
        c: 'How many defective statements nobody has reported',
        e: 'Which log levels are used most across the code',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Log Defects'],
        explanation: 'Log-related defects sat unreported for a median of about 320 days before anyone raised them, ' +
            'then were fixed in a median of five. The reported set is therefore a lagging and small sample of the ' +
            'real one, and an audit that counts only reported issues will look reassuring.'
    },
    {
        setup: 'Two companies describe their tracing setups and the designs sound similar.',
        question: 'What should you expect the differences to be?',
        a: 'Differences in maturity, with one further along',
        b: 'Differences in the vendors each has selected',
        c: 'Different trade-offs at the same pipeline stages',
        e: 'Differences driven by their programming languages',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Convergence'],
        explanation: 'An industrial survey of ten companies found large microservice systems commonly adopting a ' +
            'tracing and analysis pipeline of the same shape, with implementations reflecting different trade-offs ' +
            'among a variety of concerns. The architecture converges and the interesting decisions are inside it.'
    },
    {
        setup: 'A service must hold a tight tail objective and the team wants higher utilisation.',
        question: 'What is the honest framing of that request?',
        a: 'Both are achievable with better autoscaling policy',
        b: 'Utilisation is free until saturation is reached',
        c: 'They pull against each other and one must give',
        e: 'The objective should be restated as an average',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Utilisation'],
        explanation: 'Strict tail-latency requirements measurably limit utilisation and efficiency in datacenters, ' +
            'which is why latency-critical workloads are provisioned differently from throughput ones. Presenting ' +
            'the trade-off is more useful than promising both and discovering the limit in production.'
    },
    {
        setup: 'A product manager asks for an objective that matches the fastest competitor.',
        question: 'What does published practice say about such numbers?',
        a: 'Competitor numbers are usually understated in public',
        b: 'Published objectives are broadly comparable across firms',
        c: 'Very few published objectives promise tight percentiles',
        e: 'Objectives are rarely published in a comparable form',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Benchmarking'],
        explanation: 'Mining 75 real published objectives found few promising response times below ten milliseconds ' +
            'at the 90th percentile or above. Matching a number nobody publishes is not a target, and the evidence ' +
            'for what is achievable has to come from your own system.'
    },
    {
        setup: 'Removing the slow code paths has not moved your tail latency.',
        question: 'What layer is worth measuring next?',
        a: 'The client library used by the callers',
        b: 'The serialisation format between services',
        c: 'Scheduling, interrupts and power management',
        e: 'The connection pool configuration at the edge',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Tail Sources'],
        explanation: 'Fine-grained server measurement attributes tail latency to background interference, request ' +
            'reordering from scheduling, interrupt routing, CPU power saving and NUMA effects together. Eliminating ' +
            'those moved one service from a millisecond-scale 99.9th percentile to a microsecond-scale one.'
    },
    {
        setup: 'A proposal cites productivity dashboards as a way to improve delivery.',
        question: 'What does the meta-analytic evidence say?',
        a: 'It works where the metrics are agreed by the team',
        b: 'It works for individuals but not for whole teams',
        c: 'No performance benefit was found, and stress rose',
        e: 'The evidence is mixed and depends on the industry',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Monitoring People'],
        explanation: 'A meta-analysis of 94 samples and over 23,000 workers found no evidence that electronic ' +
            'performance monitoring improves performance, with an association to increased stress regardless of how ' +
            'the monitoring was done. Transparency and less invasiveness improved attitudes, not output.'
    },
    {
        setup: 'You are writing a policy on maximum pages per rotation.',
        question: 'What should the policy say about its own basis?',
        a: 'That it follows established industry practice',
        b: 'That it derives from clinical alert fatigue research',
        c: 'That paging load is unmeasured and this is a trial',
        e: 'That it matches the limits used by similar teams',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Evidence Gaps'],
        explanation: 'No software study isolates paging volume as a factor in burnout, and the alert-fatigue ' +
            'measurements come from clinical and security settings. A policy can still be sensible. Saying which ' +
            'parts are evidence and which are judgement is what lets it be evaluated later.'
    },
    {
        setup: 'A cap on on-call hours is introduced and daytime workload rises to compensate.',
        question: 'How should you read the overall effect?',
        a: 'Positive, since on-call fatigue is the greater harm',
        b: 'Neutral, since the same work is being done',
        c: 'Unclear, because the risk may have moved not fallen',
        e: 'Negative, since interruptions are worse in daytime',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Rota Design'],
        explanation: 'A systematic review found hours limits generally reducing fatigue while often increasing ' +
            'workload elsewhere, which the authors note may inadvertently increase overall risk. A limit ' +
            'redistributes load unless something also reduces what generates it.'
    },
    {
        setup: 'Your incident reports capture timelines and actions but not what responders believed.',
        question: 'What is that omission costing you?',
        a: 'Nothing, since beliefs are not verifiable facts',
        b: 'Accuracy, since recollection of belief is unreliable',
        c: 'A substantial part of what the failure can teach',
        e: 'Legal protection, if the reports are ever disclosed',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Human Factors'],
        explanation: 'A qualitative analysis of 89 failures across 70 incident reports found that what is learned ' +
            'about the role of people, as designers, operators and responders, forms a substantial part of what is ' +
            'learned about reliability. Timelines record what happened, not why it looked reasonable at the time.'
    },
    {
        setup: 'An engineer is surprised that a service fell over at three times normal load.',
        question: 'What does the incident research say about that surprise?',
        a: 'It suggests inadequate capacity planning practice',
        b: 'It suggests the load test did not model reality',
        c: 'It is common, because limits are learned by exceeding them',
        e: 'It is rare among engineers who own the service',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Scaling Limits'],
        explanation: 'A qualitative study of thirty incidents found that engineers frequently do not understand the ' +
            'scaling limits of the systems they support until those limits are exceeded, and that failures cascade ' +
            'from there. The surprise is the normal condition rather than a sign of a careless team.'
    },
    {
        setup: 'Your team adopts a practice because a well-known company published that it worked.',
        question: 'What is the specific weakness there?',
        a: 'Published accounts omit the failures along the way',
        b: 'That company had resources you do not have',
        c: 'Effects often hold in one setting and not the next',
        e: 'The account is written to recruit rather than inform',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Belief Formation'],
        explanation: 'Checking ten widely held developer beliefs across more than 300,000 changes found most ' +
            'supported only sporadically, with large effects appearing in one project or release and vanishing in ' +
            'the next. A published success is real evidence about that setting and weak evidence about yours.'
    },
    {
        setup: 'You want to write a logging guideline that developers will actually follow.',
        question: 'What does the research say they weigh today?',
        a: 'Mainly the performance cost of each statement',
        b: 'Mainly the conventions in the surrounding file',
        c: 'A wide set of benefits and costs, balanced informally',
        e: 'Mainly what the logging library makes convenient',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Decisions'],
        explanation: 'A survey of 66 developers with a study of 223 logging issues found a wide range of benefits ' +
            'and costs being weighed, balanced with ad hoc strategies, and most of those considerations absent from ' +
            'prior research. A guideline that names only performance addresses a fraction of the real reasoning.'
    },
    {
        setup: 'A privacy review asks whether your logs could contain personal data.',
        question: 'What is the realistic answer for most systems?',
        a: 'No, because redaction is applied at the logger',
        b: 'No, because developers are trained not to log it',
        c: 'Probably, and developers name it as a known cost',
        e: 'Only in debug builds, which never run in production',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Sensitive Data'],
        explanation: 'Exposing users\' sensitive information appears in developers\' own accounts of what logging ' +
            'costs them. It is a recognised risk rather than an unusual accident, which is why the durable control ' +
            'is redaction at the logger rather than vigilance at the keyboard.'
    },
    {
        setup: 'A tracing rollout stalls at 60 percent of services and the traces are thin.',
        question: 'What is the structural reason?',
        a: 'The unadopted services generate most of the traffic',
        b: 'Sampling rates were set inconsistently across teams',
        c: 'A path breaks wherever context is not propagated',
        e: 'The collector cannot merge traces from mixed versions',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Propagation'],
        explanation: 'Distributed tracing requires every component to add and propagate headers, which is repeatedly ' +
            'named as what has slowed its adoption. Partial adoption yields fragments rather than a proportional ' +
            'share of complete traces, so the value arrives late and all at once.'
    },
    {
        setup: 'Your monitoring store loses a few seconds of data when a node restarts.',
        question: 'How should you weigh that against its availability?',
        a: 'Data loss is unacceptable in a system of record',
        b: 'Backfill the gap from the agents after recovery',
        c: 'It is a reasonable trade if reads stay available',
        e: 'Interpolate the missing points at query time',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Availability'],
        explanation: 'One production monitoring store deliberately accepts dropping small amounts of data on the ' +
            'write path in exchange for remaining available for reads and writes through failures, because ' +
            'operators need aggregate behaviour now. Monitoring is not a system of record, which is what permits ' +
            'the trade.'
    },
    {
        setup: 'Approximating one stage of your telemetry pipeline saves less than hoped.',
        question: 'Why might that be?',
        a: 'The approximation error grows through the pipeline',
        b: 'The savings were offset by extra query complexity',
        c: 'The cost is spread across ingestion, compute and storage',
        e: 'The stage you approximated was not the busiest one',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Query Cost'],
        explanation: 'Rule queries over telemetry are expensive because of raw ingestion, repeated computation and ' +
            'costly storage together, which is why work in this area targets all three stages. Optimising one ' +
            'usually moves the cost to another rather than removing it.'
    },
    {
        setup: 'A platform team proposes collecting less by deciding what to collect at runtime.',
        question: 'What has that approach achieved in practice?',
        a: 'Modest savings, offset by the decision overhead',
        b: 'Large savings, at a measurable cost to diagnosis',
        c: 'Large savings while preserving diagnostic quality',
        e: 'Savings only for metrics, not for logs or traces',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Selective Collection'],
        explanation: 'A system collecting selectively by which component is unhealthy, where it sits and at what ' +
            'granularity cut log volume by as much as 95 percent while maintaining quality for downstream ' +
            'diagnosis, particularly post-hoc. The default of collecting everything is expensive and not obviously ' +
            'safer.'
    },
    {
        setup: 'Your sampling keeps a fixed fraction of traces chosen without regard to content.',
        question: 'What property of traces makes that a poor fit?',
        a: 'Traces vary widely in the number of spans',
        b: 'Traces are correlated with each other in time',
        c: 'Their distribution is long-tailed, so rare ones vanish',
        e: 'Traces from different services are not comparable',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Sampling'],
        explanation: 'Uniform sampling is described as insufficient for preserving observability precisely because ' +
            'traces follow a long-tail distribution, so the minority that are critical become rare or absent after ' +
            'sampling. It is representative of volume and unrepresentative of what you will want to look at.'
    },
    {
        setup: 'Your tracing design differs from a peer company at almost every stage.',
        question: 'What does the survey evidence suggest that means?',
        a: 'One of the two designs is significantly less mature',
        b: 'The companies are at different scales of traffic',
        c: 'Different trade-offs, since the shape usually converges',
        e: 'Different vendor relationships driving the choices',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Convergence'],
        explanation: 'An industrial survey across ten companies found large microservice systems commonly adopting a ' +
            'tracing and analysis pipeline of the same broad shape, with implementations reflecting different ' +
            'trade-offs among a variety of concerns. Divergence inside a converged shape is the expected pattern.'
    },
    {
        setup: 'Your retained traces are all anomalous and comparison across them is unhelpful.',
        question: 'What is missing from the retained set?',
        a: 'Traces taken from the services that rarely fail',
        b: 'Traces long enough to show the whole request',
        c: 'The balance and coverage the whole set needs',
        e: 'Traces from periods well outside the incident window',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Sample Quality'],
        explanation: 'Tail-based samplers evaluate traces individually and neglect the collective attributes of the ' +
            'retained set, meaning comprehensiveness, balance and consistency. Those belong to the sample rather ' +
            'than to any trace, and a set made only of anomalies has no normal to read them against.'
    },
    {
        setup: 'You have budget for either faster hardware or work on how requests queue.',
        question: 'Which more reliably improves the tail?',
        a: 'Faster hardware, which shortens every service time',
        b: 'Neither reliably, without profiling the workload first',
        c: 'The queueing work, given how tails are actually formed',
        e: 'Faster hardware, since queueing is a software concern',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Prioritisation'],
        explanation: 'Because slow requests block those behind them, most of a measured tail is ordinary work that ' +
            'waited, and improving queueing behaviour is argued to yield more than mitigating individual hiccups. ' +
            'Faster hardware shortens service times and leaves the disparity that fills the queue.'
    },
    {
        setup: 'A team proposes running latency-critical services at the same utilisation as batch.',
        question: 'What will that cost them?',
        a: 'Nothing, if autoscaling reacts quickly enough',
        b: 'Throughput, which will fall under contention',
        c: 'The tail, and possibly their energy budget too',
        e: 'Availability, since instances will be evicted',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Trade-offs'],
        explanation: 'Server measurements show explicit trade-offs between throughput, energy and tail latency, and ' +
            'strict tail requirements measurably limit how densely a fleet can be packed. Running both workloads at ' +
            'one utilisation means one of them is being quietly given a different objective.'
    },
    {
        setup: 'Your team debates whether to invest in a better experience metric.',
        question: 'What is the argument for doing so?',
        a: 'The simple metrics are difficult to collect reliably',
        b: 'The simple metrics vary too much between browsers',
        c: 'The simple metrics correlate poorly with experience',
        e: 'The simple metrics cannot be compared across releases',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Proxy Metrics'],
        explanation: 'The web performance literature frames this as a trade-off: metrics like document completion ' +
            'are simple to measure and knowingly inaccurate, while the ones that track perceived quality are ' +
            'complex enough to be relegated to lab experiments. The investment buys fidelity, not convenience.'
    },
    {
        setup: 'Half your alerts are dismissed and the team says the volume is manageable.',
        question: 'What should worry you about that report?',
        a: 'That volume is being measured over the wrong window',
        b: 'That dismissals are not being recorded consistently',
        c: 'That fatigue is a continuum and design drives it too',
        e: 'That the team may be under-reporting the burden',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Alert Design'],
        explanation: 'Reviews describe alert fatigue as experienced on a continuum rather than as a threshold, and ' +
            'driven by alert design and institutional norms as much as by volume. A manageable count with routine ' +
            'dismissal is the condition itself rather than evidence against it.'
    },
    {
        setup: 'A detector is tuned until it catches every incident in a replay of last quarter.',
        question: 'What has that tuning likely optimised for?',
        a: 'Detection speed on the incidents in the replay',
        b: 'Robustness to changes in the underlying workload',
        c: 'Point-level scores, which need not mean usable alerts',
        e: 'Coverage of the services that failed most often',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Event Level'],
        explanation: 'Point-level accuracy does not imply event-level detection: a detector can score well per ' +
            'timestamp while fragmenting an incident into many alerts or missing its onset, and threshold and ' +
            'minimum-duration choices change that substantially without touching the model.'
    },
    {
        setup: 'Your machine-learning alerting pilot is accurate and the responders distrust it.',
        question: 'What does the reported experience suggest?',
        a: 'The accuracy claims will not survive contact with production',
        b: 'Trust will follow once the team has used it longer',
        c: 'Uninterpretable alerts are dismissed regardless of accuracy',
        e: 'The pilot needs a fallback to the previous thresholds',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Interpretability'],
        explanation: 'One production support team reported machine-learning pilots proving uninterpretable and ' +
            'static thresholds producing overwhelming fatigue, with trust restored by simple interpretable rules ' +
            'against a seasonal baseline. A responder who cannot reason about an alert will learn to dismiss it.'
    },
    {
        setup: 'You are asked whether writing more runbooks is worth the effort.',
        question: 'What does the large-scale evidence support?',
        a: 'They pay off only for the most frequent alerts',
        b: 'They are used less than teams expect them to be',
        c: 'They are widely used and reduce mitigation effort',
        e: 'They are superseded by automated remediation quickly',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Runbooks'],
        explanation: 'A study of over four thousand troubleshooting guides mapped to incidents, with feedback from ' +
            'more than four hundred on-call engineers, found them widely used and significantly reducing mitigation ' +
            'effort, alongside a taxonomy of quality gaps. Worth writing and worth reviewing.'
    },
    {
        setup: 'A team wants incident categories that will still be useful in three years.',
        question: 'What should those categories be derived from?',
        a: 'The taxonomy their cloud provider publishes',
        b: 'The structure of the services being operated',
        c: 'The contributing factors their own incidents show',
        e: 'An industry standard set agreed across companies',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Taxonomy'],
        explanation: 'Analysis of over two thousand incidents across more than four hundred services found ad hoc ' +
            'taxonomies failing to span the factors that actually contribute, which motivated deriving a ' +
            'hierarchical scheme from the incident corpus itself. Categories invented in advance encode what was ' +
            'imaginable then.'
    },
    {
        setup: 'You want to cut the duration of your worst incidents by a third.',
        question: 'Where does the evidence say the time goes?',
        a: 'Into diagnosing genuinely difficult faults',
        b: 'Into coordinating between the responding teams',
        c: 'Into gaps in detection and mitigation processes',
        e: 'Into waiting for approval to deploy the fix',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Duration'],
        explanation: 'A study of hundreds of high-severity incidents in a large cloud service found delays sitting ' +
            'in the process: how long detection took, how root-causing proceeded, how mitigation was reached. The ' +
            'fault sets a floor on duration and the process usually sets the actual number.'
    },
    {
        setup: 'A downstream team asks you to freeze the wording of your log messages.',
        question: 'What are they really asking for?',
        a: 'A guarantee that log volume will not increase',
        b: 'Consistent formatting across all your services',
        c: 'An interface, from something never treated as one',
        e: 'Advance notice before any logging library upgrade',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Contracts'],
        explanation: 'Between a fifth and nearly half of logging statements change over their lifetime, often within ' +
            'days of being written, and the people editing them do not consult downstream consumers. A freeze on ' +
            'prose is a request to treat as a contract something the emitting team has never governed that way.'
    },
    {
        setup: 'You audit two teams and find their logging densities differ by an order of magnitude.',
        question: 'What should the audit conclude?',
        a: 'That one team is under-instrumenting its services',
        b: 'That the teams have different reliability requirements',
        c: 'That variation this large is the documented norm',
        e: 'That one team adopted the convention and one did not',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Variation'],
        explanation: 'Studies across dozens of open-source projects and across kernel subsystems found logging ' +
            'density and level varying sharply between projects and inside a single one, with no apparent reason. ' +
            'An audit that reads variation as failure will find failure everywhere it looks.'
    },
    {
        setup: 'You want to justify investment in logging quality rather than in log analysis tooling.',
        question: 'What does the research base say about that split?',
        a: 'Both are equally well covered by existing work',
        b: 'Quality is well studied and analysis is not',
        c: 'Analysis dominates, and quality is comparatively unstudied',
        e: 'Neither has attracted much research attention',
        mmr: 300,
        tags: ['Instrumentation & Signal Design', 'Evidence Gaps'],
        explanation: 'A mapping study organising the field as why, where, what and how well found the where and what ' +
            'questions taking most attention, with why to log and how well the logging performs comparatively ' +
            'unstudied. A separate review found the majority of work addressing preprocessing rather than authoring.'
    },
    {
        setup: 'You are asked to halve tracing overhead without reducing the spans collected.',
        question: 'Where should the work go?',
        a: 'Into the sampling decision made per request',
        b: 'Into the in-process buffering of spans',
        c: 'Into how trace data is serialised for export',
        e: 'Into the propagation of context between services',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Tracing Overhead'],
        explanation: 'Analysis of common tracing frameworks identified serialising trace data for export as the ' +
            'largest single contributor to overhead, ahead of recording the spans themselves. That directs the work ' +
            'at encoding and batching rather than at what the code instruments.'
    },
    {
        setup: 'A team is told to keep query latency flat while doubling the metrics they collect.',
        question: 'What makes that hard?',
        a: 'Ingest throughput scales worse than storage does',
        b: 'Retention windows must shorten to compensate',
        c: 'Access time rises with the number of series',
        e: 'Dashboards will need to be rewritten to compensate',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Cardinality'],
        explanation: 'Access time in a time-series store rises with data cardinality and the count of measurements, ' +
            'which historically forced teams to keep fewer metrics at lower frequency in order to keep queries ' +
            'answerable. The pressure lands on the read path, which is the one capacity planning models least.'
    },
    {
        setup: 'You must justify downsampling metrics older than a week.',
        question: 'What is the strongest argument?',
        a: 'Storage cost grows without bound otherwise',
        b: 'Old data is less accurate than recent data',
        c: 'Recent points are worth far more during an incident',
        e: 'Query engines cannot index old data efficiently',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Resolution'],
        explanation: 'Production monitoring stores rest on the observation that operators emphasise aggregate ' +
            'analysis and that recent points are of much higher value for diagnosing an ongoing problem. ' +
            'Downsampling is a judgement about where value sits, which is a better argument than cost alone.'
    },
    {
        setup: 'A proposal is to delete logging from the twenty files with the most defects.',
        question: 'What does the evidence say the proposal would do?',
        a: 'Reduce defects by simplifying those files',
        b: 'Leave defects unchanged and save some storage',
        c: 'Remove diagnostics from where concern was highest',
        e: 'Improve maintainability without affecting defects',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Correlation'],
        explanation: 'Files with logging carry higher post-release defect densities and the authors are explicit ' +
            'that removing logs is not the lever, because developers log where they are concerned. Acting on the ' +
            'correlation backwards costs the diagnostics and keeps the defects.'
    },
    {
        setup: 'A vendor demonstrates automated trace analysis and your engineers are unimpressed.',
        question: 'What context explains their reaction?',
        a: 'The demonstration used synthetic rather than real traces',
        b: 'Automated analysis has repeatedly failed in production',
        c: 'Practice is still visual, so the workflow is unfamiliar',
        e: 'The tool duplicates what their dashboards already show',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Practice'],
        explanation: 'An industrial survey of ten companies found visualisation and statistic-based metrics to be ' +
            'the common means of trace analysis, with machine learning and data mining seldom used. The gap between ' +
            'the literature and the operations room is what a demonstration has to bridge.'
    },
    {
        setup: 'A performance regression is claimed on the basis of one benchmark run.',
        question: 'What is the weakest part of that claim?',
        a: 'The benchmark may not reflect production traffic',
        b: 'The comparison baseline may be out of date',
        c: 'A single run cannot establish a tail at all',
        e: 'The machine may have been under other load',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Measurement'],
        explanation: 'A study of 586 Java microbenchmarks found 38 percent with a 99th percentile more than 30 ' +
            'percent above the median even in steady state, with a worst case of 659 times. Tail variance is ' +
            'intrinsic, so one run describes the middle and leaves the edge unmeasured.'
    },
    {
        setup: 'A product team proposes publishing a single-digit millisecond latency promise.',
        question: 'What does published practice indicate?',
        a: 'Such promises are standard for modern services',
        b: 'Such promises are common but rarely honoured',
        c: 'Such promises are very rare in published objectives',
        e: 'Such promises are only made for internal services',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Objective Setting'],
        explanation: 'Mining 75 real published objectives found few promising response times below ten milliseconds ' +
            'at the 90th percentile or above, which is offered as evidence that single-digit objectives face ' +
            'genuine research challenges. Promising one means having your own measurement, not a benchmark.'
    },
    {
        setup: 'You are asked why your user-facing service is more reliable than the database under it.',
        question: 'What is the usual explanation?',
        a: 'The database is under heavier load than the service',
        b: 'The service is deployed more conservatively',
        c: 'The layer above absorbs faults with retries and fallbacks',
        e: 'The database reports failures the service does not',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Dependencies'],
        explanation: 'Failure data across web, cloud and gaming services shows high-level user-facing services ' +
            'failing less often than low-level infrastructure, which the authors attribute to fault-tolerance ' +
            'techniques at the higher layer. Remove that tolerance and your number becomes your dependency\'s.'
    },
    {
        setup: 'Your session-level experience metric disagrees with your page-load objective.',
        question: 'Which should you believe about how the product feels?',
        a: 'The page-load figure, which is measured more reliably',
        b: 'Neither, without a subjective user study to settle it',
        c: 'The session figure, since experience is a series of waits',
        e: 'The page-load figure, since it covers every session',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'User Experience'],
        explanation: 'Studies of interactive applications find perceived quality following the series of waiting ' +
            'times across a session, with a logarithmic relationship to interactive load time, and deviating from ' +
            'the first-load curve. The session measure is the one aligned with what people report.'
    },
    {
        setup: 'A wellbeing programme is proposed on the basis that pages cause burnout.',
        question: 'How should the proposal describe its evidence?',
        a: 'As established by studies of on-call engineers',
        b: 'As inferred from clinical alert fatigue research',
        c: 'As a hypothesis, since paging load is unmeasured',
        e: 'As supported by industry surveys of on-call teams',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Evidence Gaps'],
        explanation: 'The software burnout literature, including a mapping study of 92 articles and a review across ' +
            '16,086 participants, measures workload, culture and role clarity and does not isolate paging volume. ' +
            'The programme may be right and calling it established would not be.'
    },
    {
        setup: 'Your team can absorb twenty alerts a day and two candidate detectors are being compared.',
        question: 'How should the comparison be run?',
        a: 'On detection score, then tune volume afterwards',
        b: 'On time to detection for seeded faults',
        c: 'With both constrained to twenty alerts a day',
        e: 'On whichever the responders find easier to read',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Alert Budget'],
        explanation: 'Evaluating detectors under matched alert budgets found no method dominating, and rankings ' +
            'that looked clear under unconstrained metrics reversing once the workload a team can absorb was ' +
            'enforced. The budget is part of the problem statement rather than a setting applied afterwards.'
    },
    {
        setup: 'A check with a one-in-a-thousand error rate is deployed across two thousand series.',
        question: 'What has to be planned before it goes live?',
        a: 'Extra storage for the alert history it will generate',
        b: 'A second detector to confirm each alert it raises',
        c: 'What to do about the alerts multiplicity will produce',
        e: 'A tuning period before the alerts reach the rota',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Multiplicity'],
        explanation: 'False positive rates that read as negligible accumulate into frequent alerts once a detector ' +
            'runs continuously across many series, and correcting for the multiplicity costs true-positive ' +
            'sensitivity. The arithmetic of scale turns an acceptable check into an unusable one.'
    },
    {
        setup: 'Every action item from your reviews is completed and the same class of failure returns.',
        question: 'What does the research identify as the gap?',
        a: 'The items were completed too slowly to prevent it',
        b: 'The reviews are examining the wrong incidents',
        c: 'The items were scoped to incidents, not to classes',
        e: 'The items lacked owners with enough authority',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Action Items'],
        explanation: 'An analysis of 359 action items from 75 public incident reports found them mostly aimed at ' +
            'performance efficiency and reliability, and mostly scoped to narrow scenarios tied to the incident ' +
            'that produced them. Completing every one still leaves the siblings untouched.'
    },
    {
        setup: 'A change passes schema validation and takes production down anyway.',
        question: 'Which class of misconfiguration is that?',
        a: 'A constraint violation the schema failed to encode',
        b: 'A resource that was unavailable at start-up',
        c: 'A legal value whose meaning was misunderstood',
        e: 'An integration mismatch between two components',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Misconfiguration'],
        explanation: 'A study of 772 real misconfiguration issues classified causes as constraint violation, ' +
            'resource unavailability, component integration error, and misinterpretation of configuration ' +
            'semantics. Schema validation reaches the first and part of the fourth is invisible to it by ' +
            'construction.'
    },
    {
        setup: 'Instrumentation work is unfunded and you need cross-service visibility this quarter.',
        question: 'What has been shown to work without code changes?',
        a: 'Correlating logs by timestamp across services',
        b: 'Synthetic probes exercising each service endpoint',
        c: 'Network-level tracing reconstructing the request path',
        e: 'Sampling host metrics at a much higher frequency',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Instrumentation Cost'],
        explanation: 'A network-centric tracing framework requiring no application changes located over seventy ' +
            'critical performance anomalies across more than twenty-six companies and cut troubleshooting from ' +
            'hours to minutes. It cannot see application-internal state, which is where its limit sits.'
    }
];
exports.default = sreQuestions;
