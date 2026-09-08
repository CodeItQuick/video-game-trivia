"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const onCallDeveloperQuestions = [
    {
        question: 'What is the difference between monitoring and observability?',
        a: 'They are two different names for the same practice',
        b: 'Observability is monitoring with better dashboards attached to it',
        c: 'Monitoring watches known failure modes, observability asks new questions of the data',
        e: 'Monitoring covers infrastructure while observability covers the application code',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Concepts'],
        explanation: 'Monitoring answers questions you thought of in advance, which is why it is built as alerts on ' +
            'known signals. Observability is the property that lets you answer a question nobody anticipated, without ' +
            'shipping new code to find out. Dashboards serve both and are neither.'
    },
    {
        setup: 'A log line reads "Error processing request".',
        question: 'What is missing?',
        a: 'A severity level, which the framework should have added',
        b: 'A timestamp, without which the line cannot be ordered',
        c: 'Which request, which error, and the context to find it again',
        e: 'The service name, so you know where it came from',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Logging'],
        explanation: 'The line tells you something failed and gives you nothing to act on: no identifier to correlate ' +
            'with, no error detail, no user or resource. Timestamps and levels are usually added by the framework. A ' +
            'log you cannot join to anything else is a log you will read once and abandon.'
    },
    {
        question: 'Why prefer structured logs over free-form strings?',
        a: 'They are smaller on disk than free-form text is',
        b: 'They are easier to read on a terminal',
        c: 'Fields can be queried and aggregated without parsing prose',
        e: 'They cannot accidentally contain secrets or personal data',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Structured Logging'],
        explanation: 'A field is something you can filter, group and chart; a sentence is something you regex until ' +
            'someone rewords it. Structured lines are usually larger and less pleasant to read raw, which is the ' +
            'trade. Nothing about the format stops you logging a password.'
    },
    {
        setup: 'A dashboard shows average response time of 200 ms and users complain of slowness.',
        question: 'What are you not seeing?',
        a: 'The error rate, which a latency chart never shows',
        b: 'The request count, which explains the average away',
        c: 'The tail: a few very slow requests hidden by the mean',
        e: 'The clock skew on the server reporting the metric',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Percentiles'],
        explanation: 'An average is dominated by the common case and says nothing about the worst one, so a 5% tail at ' +
            'ten seconds barely moves it. Percentiles — p95, p99 — are what expose the experience people actually ' +
            'complain about. Error rate matters too, but it is a different signal.'
    },
    {
        question: 'What is a trace?',
        a: 'A stack trace captured from an exception in one process',
        b: 'A log file covering one service over a time window',
        c: 'The record of one request as it crosses several services',
        e: 'A sampled CPU profile taken while the process ran',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Tracing'],
        explanation: 'A trace follows a single request end to end, made of spans that each record one unit of work ' +
            'with its timing and parent. That is what turns "the API is slow" into "the API waits 900 ms on the ' +
            'pricing service". A stack trace is a snapshot inside one process at one moment.'
    },
    {
        setup: 'Your service logs at DEBUG in production and the bill triples.',
        question: 'What is the right response?',
        a: 'Buy more storage, since the data has real value',
        b: 'Turn logging off until the cost has been reviewed',
        c: 'Log at INFO, with a way to raise the level when investigating',
        e: 'Sample every log line at one percent of volume',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Log Levels'],
        explanation: 'DEBUG exists for when you are looking, and leaving it on all the time pays for volume you never ' +
            'read. A runtime level switch, ideally scoped to one service or one request, keeps the detail available ' +
            'without the standing cost. Blanket sampling loses the rare lines that matter most.'
    },
    {
        question: 'What does a counter metric measure?',
        a: 'A value that goes up and down over time',
        b: 'The distribution of a value across many samples',
        c: 'A cumulative total that only increases, or resets to zero',
        e: 'The current number of items active right now',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Metrics'],
        explanation: 'A counter only climbs, so what you read off it is a rate: requests per second is the derivative ' +
            'of a request counter. A value that goes both ways is a gauge, and a distribution is a histogram. Using a ' +
            'gauge where you needed a counter loses every event between two scrapes.'
    },
    {
        setup: 'An alert fires every night at 02:00 and is always ignored.',
        question: 'What should happen to it?',
        a: 'Route it to a team that will act on it',
        b: 'Lower its severity so it stops waking anyone up',
        c: 'Fix the cause or delete it, because an ignored alert trains dismissal',
        e: 'Snooze it nightly until someone has time to investigate',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Alert Fatigue'],
        explanation: 'An alert nobody acts on has negative value: it consumes attention and teaches the on-call to ' +
            'dismiss the page reflexively, including the one that mattered. Either the condition is worth waking ' +
            'someone for and should be fixed, or it is not and should stop paging. Moving or muting it keeps the ' +
            'noise.'
    },
    {
        question: 'What is a correlation id for?',
        a: 'Identifying which user made the request that failed',
        b: 'Deduplicating log lines that were written more than once',
        c: 'Joining every log, metric and span belonging to one request across services',
        e: 'Ordering requests by the time they arrived at the edge',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Correlation'],
        explanation: 'One identifier, generated at the edge and propagated onward, is what lets you pull the whole ' +
            'story of a single failing request out of several services\' logs. Without it you are matching on ' +
            'timestamps and hoping. It identifies the request, not the person making it.'
    },
    {
        setup: 'A health check endpoint returns 200 whenever the process is running.',
        question: 'What can it not tell you?',
        a: 'Whether the process started successfully at boot',
        b: 'Whether the port is open and accepting connections',
        c: 'Whether the service can actually do its job',
        e: 'Whether the most recent deploy actually finished',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Health Checks'],
        explanation: 'A liveness check that only proves the process is alive will happily report healthy while every ' +
            'database call fails, so the load balancer keeps sending traffic into a black hole. A readiness check ' +
            'exercises the dependencies the service needs. Both are useful, and confusing them is a common outage ' +
            'extender.'
    },
    {
        setup: 'Your p99 latency is terrible, but every query you run by hand comes back fast.',
        question: 'What is the likely explanation?',
        a: 'The p99 figure is being calculated on the wrong window',
        b: 'A few rare requests are genuinely very slow to execute',
        c: 'Ordinary requests wait behind slow ones, so queueing makes the tail',
        e: 'The clock on the host reporting the metric is drifting',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Queueing'],
        explanation: 'Measured tails are dominated by head-of-line blocking rather than by the rare slow request ' +
            'itself. One slow request holds up everything behind it, so a small number of hiccups produces a large ' +
            'number of slow responses even at modest load. That is why improving how a system queues often beats ' +
            'hunting the individual slow request.'
    },
    {
        question: 'Which fails more often, a service or its infrastructure?',
        a: 'The user-facing service, because it changes far more often',
        b: 'They fail at about the same rate in practice',
        c: 'The infrastructure, because the service above it is built to tolerate faults',
        e: 'Neither, because failure rates are set by the provider',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Dependencies'],
        explanation: 'Failure reports collected across web, cloud and gaming services show high-level user-facing ' +
            'services failing less often than the low-level services beneath them. The usual reading is that the ' +
            'higher layer is where retries, replicas and fallbacks live. It also means your objective is capped by ' +
            'what you depend on unless you isolate it.'
    },
    {
        setup: 'A latency-critical service runs at 30% CPU while a batch job next to it runs at 90%.',
        question: 'Why is the first one not packed tighter?',
        a: 'Its workload cannot be scheduled efficiently across cores',
        b: 'The batch job holds a higher resource priority setting',
        c: 'Utilisation and tail latency trade off, so headroom buys the tail',
        e: 'It is a licensing constraint rather than a technical one',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Utilisation'],
        explanation: 'Strict tail-latency requirements measurably limit how hard a fleet can be packed, which is why ' +
            'latency-critical workloads are provisioned differently from throughput ones. Queueing delay rises ' +
            'sharply as utilisation approaches saturation, so the headroom is not waste, it is what the objective ' +
            'is bought with.'
    },
    {
        setup: 'A team measures site speed by when the page finishes loading.',
        question: 'Why is that a weak measure of perceived speed?',
        a: 'It is difficult to measure reliably in a browser',
        b: 'It varies too much between browsers to compare',
        c: 'It is easy to collect and correlates poorly with perceived speed',
        e: 'It cannot be collected without slowing the page down',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'User Experience'],
        explanation: 'The web performance literature is blunt about this trade-off: the metrics that are simple to ' +
            'collect, such as document completion, are knowingly inaccurate, and the metrics that track perceived ' +
            'quality better are complex enough to be confined to lab conditions. Choosing the easy number is a ' +
            'decision about fidelity, not a free one.'
    },
    {
        setup: 'Someone proposes an objective of 5 ms at the 99th percentile for a public web API.',
        question: 'How should you treat that number?',
        a: 'As normal, since modern services are fast',
        b: 'As too loose, most APIs promise better',
        c: 'As unusual, because published objectives rarely promise single-digit milliseconds',
        e: 'As meaningless, since percentiles cannot be promised',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Objective Setting'],
        explanation: 'A study of real published objectives found very few promising response times below 10 ms at ' +
            'the 90th percentile or above. That does not make it impossible, it makes it a claim that needs ' +
            'evidence from your own system rather than an aspiration copied from a slide.'
    },
    {
        setup: 'One service slows down and three unrelated services go down a minute later.',
        question: 'What has most likely happened?',
        a: 'The three services share a bug',
        b: 'A deploy went out to all four at once',
        c: 'The failure cascaded through dependencies nobody had traced',
        e: 'The monitoring is reporting the same outage four times',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Cascading Failure'],
        explanation: 'Studies of real incident reports find cascading failure to be one of the common shapes of a ' +
            'major outage, and find that engineers frequently do not know the scaling limits of the systems they ' +
            'support until those limits are exceeded. The dependency that carries the cascade is usually one nobody ' +
            'listed.'
    },
    {
        question: 'What is a runbook for?',
        a: 'Recording what happened once the incident is fully over',
        b: 'Proving to auditors that a documented process exists',
        c: 'Carrying the steps a responder would otherwise derive under pressure',
        e: 'Replacing the need for an on-call rota entirely',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Runbooks'],
        explanation: 'A study of over four thousand troubleshooting guides found they are widely used and measurably ' +
            'reduce the effort of mitigating an incident. The same study found them commonly incomplete and ' +
            'unstructured, so a runbook is worth writing and worth distrusting at the same time.'
    },
    {
        setup: 'The incident template asks you to record the root cause.',
        question: 'What is wrong with the question as asked?',
        a: 'Nothing, because every incident has one true cause',
        b: 'It should ask for the person responsible instead',
        c: 'Incidents have several contributing factors, and picking one loses the rest',
        e: 'Root cause can only be found by an external reviewer',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Contributing Factors'],
        explanation: 'An analysis of over two thousand incidents across more than four hundred services found that a ' +
            'single root-cause label is error-prone and inadequate for what actually produced the incident. The ' +
            'useful output is the set of contributing factors, because that is the set you can act on.'
    },
    {
        setup: 'An outage starts and the plan is to go and read the logs.',
        question: 'Why is that a weak first ten minutes?',
        a: 'Logs are usually unavailable while the outage is ongoing',
        b: 'Logs are less trustworthy than metrics during an incident',
        c: 'Reading logs by hand is slow and error-prone under pressure',
        e: 'Logs only help after the incident has been resolved',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Triage'],
        explanation: 'Manual investigation of logs and traces is repeatedly described in the incident-management ' +
            'literature as laborious and error-prone for on-call engineers, which is precisely why it is the step ' +
            'most targeted for automation. Logs are still where the answer is, so the fix is narrowing the search ' +
            'before you start reading.'
    },
    {
        setup: 'A release broke production and the application code in it is provably correct.',
        question: 'Where should you look next?',
        a: 'At the previous release, which must have been faulty',
        b: 'At hardware faults in the deployment target itself',
        c: 'At configuration, which is a leading cause of failure itself',
        e: 'At the tests, which must have been skipped somehow',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Misconfiguration'],
        explanation: 'An empirical study of 772 real misconfiguration issues classifies their causes as constraint ' +
            'violations, unavailable resources, component integration errors and misread configuration semantics. ' +
            'Configuration is code that is deployed without being compiled, reviewed or tested to the same standard.'
    },
    {
        setup: 'An alert fires every Monday at 09:00 and is always dismissed.',
        question: 'What is the problem with the threshold?',
        a: 'It is set too high for the weekend traffic',
        b: 'It is checking the wrong metric for this service',
        c: 'It is static, so a normal weekly pattern looks like a problem',
        e: 'It is evaluated far too frequently to be stable',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Seasonality'],
        explanation: 'A production support team that replaced static thresholds with simple, interpretable rules ' +
            'against a seasonal baseline reported that operators went from ignoring alerts to trusting them. The ' +
            'lesson is not that machine learning was needed. It is that a threshold with no notion of normal will ' +
            'keep firing on normal.'
    },
    {
        setup: 'Your team routinely dismisses about half the pages it receives.',
        question: 'What does that dismissal rate tell you?',
        a: 'The team needs more training on how alerts work',
        b: 'The rota is understaffed for the volume it receives',
        c: 'The alerts are being tuned by being ignored, which is the failure',
        e: 'Nothing, because some amount of alert noise is unavoidable',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Alert Fatigue'],
        explanation: 'Reviews of alert fatigue describe it as a continuum rather than a switch, driven by the design ' +
            'of the alerts and the norms of the team as much as by raw volume. Once dismissal is routine the ' +
            'response rate falls for the alerts that matter too, and the team cannot tell which those were.'
    },
    {
        question: 'Which anomaly detection algorithm should you reach for first?',
        a: 'The most recently published one with a strong benchmark',
        b: 'A neural network, which handles any shape of data',
        c: 'None by default, because the winner depends on your data',
        e: 'A simple standard deviation rule, which is always sufficient',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Detection'],
        explanation: 'A comparison of 71 algorithms over 976 datasets, and a second study of 17 more, both find no ' +
            'algorithm that dominates. Effectiveness depends on the anomaly type, the data and where the threshold ' +
            'is set, which is why the choice is an experiment on your own data rather than a recommendation.'
    },
    {
        setup: 'Your logging bill doubled after a release and nothing obvious changed.',
        question: 'Where do you look first?',
        a: 'At the total number of services now emitting logs',
        b: 'At the retention setting configured on the log store',
        c: 'At which few log statements are producing most of the volume',
        e: 'At the compression settings used by the log pipeline',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Log Hotspots'],
        explanation: 'Logging cost concentrates in a small number of statements, called log hotspots. One industrial ' +
            'system cut daily log storage from 19.7 PB to 12.0 PB, about 39 percent, by finding and reducing them. ' +
            'A statement in a hot path is worth more attention than every statement in a cold one.'
    },
    {
        question: 'How long should you keep application logs?',
        a: 'As long as storage allows, since you cannot know what you will need',
        b: 'Exactly as long as the compliance rule requires, and no longer',
        c: 'About as long as they are read, far shorter than most defaults',
        e: 'Long enough to cover a full release cycle, whatever that is',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Retention'],
        explanation: 'Retention windows are commonly set at 90 days or more without anyone checking. A cost analysis ' +
            'found that cutting 90 days to 14 reduced storage cost by up to 78 percent while keeping more than 97 ' +
            'percent of the logs that were actually read during debugging. Compliance is a separate requirement and ' +
            'usually applies to a subset.'
    },
    {
        question: 'Why is older monitoring data kept at lower resolution?',
        a: 'Older data is measurably less accurate than recent data',
        b: 'Query engines cannot index older data efficiently enough',
        c: 'Recent points are worth much more for diagnosing a live problem',
        e: 'It is required by data protection compliance rules',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Resolution'],
        explanation: 'The design of production monitoring stores rests on an observation about how they are used: ' +
            'operators care about aggregate behaviour rather than individual points, and recent points matter far ' +
            'more than old ones when something is happening now. Downsampling old data is a decision about value, ' +
            'not about accuracy.'
    },
    {
        setup: 'Two files in the same service log at completely different levels of detail.',
        question: 'What does that most likely reflect?',
        a: 'One file is simply more important than the other',
        b: 'A deliberate performance optimisation in the hot path',
        c: 'Different authors applying different criteria, because there is no shared convention',
        e: 'A logging library upgrade applied to only one file',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Consistency'],
        explanation: 'Studies across dozens of open-source projects find logging density and level choice vary ' +
            'sharply both between projects and within a single one, while the choice of what context to log is ' +
            'fairly consistent. Developers agree on what is worth recording and disagree on how much and how ' +
            'loudly.'
    },
    {
        setup: 'You run the same benchmark twice and the slowest results differ by a factor of ten.',
        question: 'What should you conclude?',
        a: 'One of the two runs must have been invalid',
        b: 'The benchmark is measuring the wrong thing entirely here',
        c: 'Tail measurements are unstable, so one run cannot establish a tail',
        e: 'The machine needs to be restarted between the runs',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Measurement'],
        explanation: 'A study of 586 Java microbenchmarks found that 38 percent had a 99th-percentile time more ' +
            'than 30 percent above their median even in the steady phase, with a worst case of 659 times the ' +
            'median. A single run tells you about the middle of the distribution and almost nothing about its tail.'
    }
];
exports.default = onCallDeveloperQuestions;
