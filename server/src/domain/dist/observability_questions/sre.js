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
    }
];
exports.default = sreQuestions;
