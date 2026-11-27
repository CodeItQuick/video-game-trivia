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
            'ten seconds barely moves it. Percentiles such as p95 and p99 expose the experience people actually ' +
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
    },
    {
        setup: 'You review a year of changes to one service and most touch the wording of log lines.',
        question: 'Is that a waste of effort?',
        a: 'Yes, because the wording does not change behaviour',
        b: 'Yes, because nobody reads those lines anyway',
        c: 'No, it is the normal shape of maintaining logs',
        e: 'No, but only if the changes were reviewed properly',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Maintenance'],
        explanation: 'A replication study across 21 Apache projects found a higher share of logging changes were ' +
            'quality edits, meaning formatting, style and spelling, than were co-changes with the feature the log ' +
            'describes. Log lines are read by people under pressure, so their wording is part of the work rather ' +
            'than an afterthought.'
    },
    {
        setup: 'A developer says they always log at the start and end of a request.',
        question: 'What does the code usually show?',
        a: 'The code matches what they described exactly',
        b: 'The code logs more than they described',
        c: 'Several such places have no logging at all',
        e: 'The logging was added later by someone else',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Intent'],
        explanation: 'An industrial study combining interviews with source analysis found major gaps between what ' +
            'developers said their logging intentions were and what the code actually did, including snippets with ' +
            'no logging that the same people believed they had instrumented. Stated policy and shipped behaviour ' +
            'come apart quietly here.'
    },
    {
        question: 'How do developers decide how much to log?',
        a: 'By following the logging guideline for the project',
        b: 'By matching the level used in nearby code',
        c: 'By weighing costs and benefits case by case',
        e: 'By logging everything and filtering it later',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Decisions'],
        explanation: 'A survey of 66 developers with a study of 223 logging issues found a wide range of benefits ' +
            'and costs being weighed, and ad hoc strategies for balancing them rather than any stated rule. Most of ' +
            'those considerations had never been written down in the research either, so the tacit part is large.'
    },
    {
        setup: 'Tracing is slowing your service and you have already reduced the number of spans.',
        question: 'What else is worth looking at?',
        a: 'The number of services the request touches',
        b: 'The size of each individual span record',
        c: 'The work of serialising the trace data for export',
        e: 'The sampling rate configured on the agent',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Tracing Overhead'],
        explanation: 'Measurements across common tracing frameworks found that serialising trace data for export is ' +
            'the largest single source of overhead, ahead of recording the spans themselves. That points at the ' +
            'exporter and the batching settings rather than at how finely the code is instrumented.'
    },
    {
        question: 'Why is a dashboard query over raw telemetry expensive?',
        a: 'Because the query language is hard to optimise',
        b: 'Because dashboards refresh more often than needed',
        c: 'Because ingesting, recomputing and storing all cost together',
        e: 'Because raw data cannot be indexed at all',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Query Cost'],
        explanation: 'The cost of a rule query over telemetry is not one thing. It is raw ingestion, repeated ' +
            'computation over the same windows, and expensive storage, all at once. That is why approximating at ' +
            'one stage alone tends to disappoint, and why the cheapest wins usually change what is ingested.'
    },
    {
        question: 'What do most organisations actually monitor with?',
        a: 'The leading commercial observability platforms',
        b: 'A mix of open-source tools chosen per team',
        c: 'Crude tooling, because better costs real investment',
        e: 'Whatever their cloud provider includes by default',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Practice'],
        explanation: 'A survey of over 140 practitioners across more than 70 organisations found industrial ' +
            'monitoring commonly done with crude technology despite a rich market, with the investment required ' +
            'given as the reason. The gap between what is available and what is running is the normal state, not a ' +
            'sign of an unusual team.'
    },
    {
        setup: 'A colleague proposes deleting log statements from the files with the most defects.',
        question: 'What is wrong with that plan?',
        a: 'It would break the log-processing pipeline downstream',
        b: 'It would make the defect count harder to measure',
        c: 'The logs mark where developers were worried, not the cause',
        e: 'It would violate the retention policy for the service',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Correlation'],
        explanation: 'Files containing logging statements do show higher post-release defect densities, in seven of ' +
            'eight studied releases. The direction is not established and the reading the authors give is the ' +
            'opposite of the plan: developers log where they are concerned, so those files deserve more inspection ' +
            'rather than fewer logs.'
    },
    {
        setup: 'One file in the service carries far more logging than its neighbours.',
        question: 'What can that tell you?',
        a: 'How experienced the author of the file was',
        b: 'How often the file has been refactored',
        c: 'Roughly as much about defects as prior defect counts',
        e: 'How well the file is covered by tests',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Signals'],
        explanation: 'Log-related product and process metrics correlated with post-release defects about as strongly ' +
            'as pre-release defect counts, which are among the best-known predictors, and added up to 40 percent to ' +
            'the explanatory power of a defect model. It is a signal about attention, not a measure of quality.'
    },
    {
        setup: 'A log-related bug is fixed by someone who did not write the line or own the method.',
        question: 'Is that unusual?',
        a: 'Yes, log fixes normally go to the author',
        b: 'Yes, ownership rules usually prevent it',
        c: 'No, it is the common case for log defects',
        e: 'No, but it usually means the fix was rushed',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Ownership'],
        explanation: 'A study of log-related issues found the developer fixing one is often neither the author of ' +
            'the statement nor the owner of the method containing it. Logging has no clear expert, which is part of ' +
            'why defects in it sit unreported for so long before anyone acts.'
    },
    {
        setup: 'A vendor quotes an availability figure in its marketing material.',
        question: 'What should you want to see instead?',
        a: 'The same figure broken down by region',
        b: 'A longer measurement window for the figure',
        c: 'What it measures, over what period, and the penalty',
        e: 'An independent audit of the reported number',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Agreements'],
        explanation: 'Research on service level agreements is dominated by academic and controlled settings rather ' +
            'than industrial ones, and reviews find concrete metrics for assessing quality of service in them to be ' +
            'scarce. A number without its indicator, its window and its consequence is not yet a commitment.'
    },
    {
        question: 'How many published cloud quality metrics have been empirically validated?',
        a: 'Most of them, since they are widely used',
        b: 'About half, with the rest under review',
        c: 'Around one in ten of those proposed',
        e: 'Nearly all, because vendors validate before publishing',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Metric Validity'],
        explanation: 'A review catalogued 470 metric operationalizations across 84 studies and found only about ten ' +
            'percent had been empirically validated, with most addressing performance efficiency rather than other ' +
            'qualities. Being widely cited and being shown to measure something are different properties.'
    },
    {
        setup: 'Two papers report very different latency figures for similar cloud setups.',
        question: 'What most likely explains the gap?',
        a: 'One of them used faster hardware than the other',
        b: 'One of them measured a different percentile',
        c: 'The conditions were not reported well enough to compare',
        e: 'Cloud performance simply varies too much to measure',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Reproducibility'],
        explanation: 'A systematic review of cloud performance studies across six years of top venues found few ' +
            'following established principles for reproducible measurement. The numbers are usually real. What is ' +
            'missing is enough about the conditions to know whether two of them are measuring the same thing.'
    },
    {
        setup: 'A doctor receives the same drug alert three times in one patient visit.',
        question: 'What happens to their acceptance of it?',
        a: 'It stays the same, since the alert is unchanged',
        b: 'It rises, because repetition signals importance',
        c: 'It falls sharply with each additional repeat',
        e: 'It falls, but only after several weeks of exposure',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Repetition'],
        explanation: 'A study of 112 clinicians over three and a half years found the likelihood of accepting a ' +
            'reminder dropped by around 30 percent for each additional one received in the same encounter. This is ' +
            'clinical decision support, not a paging rota, and the mechanism is repetition rather than time.'
    },
    {
        setup: 'A team caps on-call hours to reduce fatigue on the rota.',
        question: 'What can go wrong with that alone?',
        a: 'The cap is hard to enforce across time zones',
        b: 'Fewer hours means less familiarity with the systems',
        c: 'The work moves elsewhere and total risk may rise',
        e: 'The cap has no measurable effect on fatigue at all',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Rota Design'],
        explanation: 'A systematic review of on-call fatigue management found hours limits generally reduce fatigue ' +
            'and often carry the unintended consequence of increasing workload elsewhere, which may raise overall ' +
            'risk. A limit redistributes the load unless something also reduces what generates it.'
    },
    {
        question: 'What does research say about paging volume and engineer burnout?',
        a: 'Higher paging volume clearly predicts higher burnout',
        b: 'Paging volume has been shown not to matter',
        c: 'It has not been isolated as a factor at all',
        e: 'It matters only above a known nightly threshold',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Evidence Gaps'],
        explanation: 'The software burnout literature, including a mapping study of 92 articles and a review across ' +
            '16,086 participants, measures workload, organisational culture and role clarity. None of it isolates ' +
            'paging volume. The effect is plausible and the measurement has not been made, which is worth knowing ' +
            'before quoting a number.'
    },
    {
        setup: 'A tool proposes a root cause category for an incident and is right about three quarters of the time.',
        question: 'What is that good for?',
        a: 'Closing the incident without further investigation',
        b: 'Replacing the on-call engineer for common incidents',
        c: 'Speeding up triage, with a human still deciding',
        e: 'Nothing, since a quarter of the time it is wrong',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Automation'],
        explanation: 'Automated root cause analysis over a year of real production incidents reached an accuracy of ' +
            'about 0.77 against the recorded category. That is genuinely useful for routing and for narrowing the ' +
            'search, and it is not diagnosis. The recorded category is itself a simplification of what caused the ' +
            'incident.'
    },
    {
        setup: 'Your team has troubleshooting guides for the ten most common alerts.',
        question: 'What should you expect from them?',
        a: 'They will remove the need for an experienced responder',
        b: 'They will go stale faster than they can be updated',
        c: 'They help measurably, and many will be incomplete',
        e: 'They mostly duplicate what the dashboards already show',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Runbooks'],
        explanation: 'A study of more than four thousand troubleshooting guides, with feedback from over four ' +
            'hundred on-call engineers, found them widely used and measurably helpful in reducing mitigation ' +
            'effort, while a taxonomy of their problems showed significant gaps in quality. Both halves are true at ' +
            'once.'
    },
    {
        question: 'What should an incident write-up say about the people involved?',
        a: 'As little as possible, to keep it blameless',
        b: 'Only which team was on call at the time',
        c: 'What they could see and decide at each point',
        e: 'Only the actions they took, without their reasoning',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Human Factors'],
        explanation: 'An analysis of 89 failures across 70 incident reports found that what is recorded about the ' +
            'role of people, as designers, operators and responders, is a substantial part of what gets learned ' +
            'about reliability. Blameless means not assigning fault, not omitting the human half of the system.'
    },
    {
        setup: 'Two developers on one team log at completely different levels of detail.',
        question: 'How common is that?',
        a: 'Rare, since most teams agree a logging standard',
        b: 'Rare, because code review would normally catch it',
        c: 'Common, both between projects and inside one',
        e: 'Common only where the team has grown quickly',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Variation'],
        explanation: 'Measurements across 28 open-source projects found logging density and level applied ' +
            'inconsistently between projects and within a single one. What the same studies found consistent is ' +
            'the choice of which context to log, so the disagreement is about volume rather than about what ' +
            'matters.'
    },
    {
        setup: 'A session token is found in a log line that shipped a month ago.',
        question: 'What has to happen to that token?',
        a: 'Nothing, if the log store is access controlled',
        b: 'It should be redacted from the stored log lines',
        c: 'It must be treated as disclosed and rotated',
        e: 'It should be rotated only if the logs left the network',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Sensitive Data'],
        explanation: 'Exposing sensitive information is one of the costs developers themselves name for logging. A ' +
            'log line has broad read access, months of retention and usually an external aggregator, so a secret ' +
            'written there has been distributed. Redacting the stored copy does not recall the copies already ' +
            'shipped.'
    },
    {
        question: 'Who should own observability for a service?',
        a: 'The platform team, which provides the tooling',
        b: 'Whoever is carrying the pager this week',
        c: 'It needs a named owner, not just better tools',
        e: 'Nobody, since every engineer contributes to it',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Ownership'],
        explanation: 'Interviews with software professionals about observability of distributed systems surfaced a ' +
            'strong need for an organisational concept, meaning strategy, roles and responsibilities, alongside the ' +
            'technical challenges. Tooling without an owner is how a service ends up instrumented in three ' +
            'incompatible ways.'
    },
    {
        setup: 'Enabling tracing on a busy service drops its throughput noticeably.',
        question: 'Is that expected?',
        a: 'No, modern tracing agents are effectively free',
        b: 'No, unless the sampling rate was set very high',
        c: 'Yes, the reported range runs from modest to severe',
        e: 'Yes, but only on serverless or short-lived workloads',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Tracing Overhead'],
        explanation: 'Measurements of common tracing frameworks report throughput falling by anywhere from about 19 ' +
            'to 80 percent, and latency rising up to about 175 percent, depending on the application and how it is ' +
            'configured. The spread is wide enough that a number from someone else tells you very little.'
    },
    {
        setup: 'A monitoring system keeps one-second data for a day and one-minute data for a year.',
        question: 'What is that design assuming?',
        a: 'That old data is less accurate than recent data',
        b: 'That storage costs fall over time for older data',
        c: 'That recent points matter far more when something breaks',
        e: 'That queries over old data are always aggregated',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Resolution'],
        explanation: 'Production monitoring stores are designed on the observation that operators care about ' +
            'aggregate behaviour rather than individual points, and that recent points are worth far more when ' +
            'diagnosing something happening now. Downsampling old data is a judgement about value, not about ' +
            'accuracy.'
    },
    {
        setup: 'A team adds hundreds of new metrics and their dashboards slow to a crawl.',
        question: 'What is the likely cause of the slowdown?',
        a: 'The dashboards are querying too long a window',
        b: 'The storage backend has run out of disk space',
        c: 'The count of distinct series has outgrown the store',
        e: 'The scrape interval was set too aggressively',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Series Count'],
        explanation: 'Time-series systems degrade as the number of distinct metrics becomes massive, and again on ' +
            'queries that span many metrics at once. It is a read-path constraint rather than a storage one, which ' +
            'is why adding capacity often fails to help.'
    },
    {
        setup: 'A log message has been printing the wrong field name for months.',
        question: 'Why did nobody report it sooner?',
        a: 'Log defects are usually caught by automated checks',
        b: 'The message was probably filtered out downstream',
        c: 'Nobody reads a log line until something goes wrong',
        e: 'Log defects are usually reported and left unfixed',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Log Defects'],
        explanation: 'A study of log-related issues found a median of around 320 days between a defective statement ' +
            'appearing and being reported, then about five days from report to fix. The delay is in noticing, not ' +
            'in repairing, because nobody is looking at the logs while things are working.'
    },
    {
        setup: 'Your tracing keeps one trace in a hundred, chosen at random.',
        question: 'What will you struggle to find?',
        a: 'The typical shape of a successful request',
        b: 'The overall throughput of the service',
        c: 'The rare traces that explain an unusual failure',
        e: 'The average latency across the whole service',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Sampling'],
        explanation: 'Traces follow a long-tailed distribution, so uniform sampling keeps plenty of the common case ' +
            'and drops the minority that matter. That is why uniform sampling is described as failing to preserve ' +
            'observability: it is representative of volume and unrepresentative of interest.'
    },
    {
        question: 'How do engineers usually work through trace data?',
        a: 'By running machine learning models across the traces',
        b: 'By exporting them into a general purpose database',
        c: 'By looking at them, helped by summary statistics',
        e: 'By replaying them against a staging environment',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Practice'],
        explanation: 'A survey of ten companies operating large microservice systems found visualisation and ' +
            'statistic-based metrics to be the common means of trace analysis, with machine learning and data ' +
            'mining seldom used. The advanced techniques exist in the literature more than in the operations room.'
    },
    {
        setup: 'Someone proposes promising a two millisecond response time at the 99th percentile.',
        question: 'What does published practice suggest?',
        a: 'That the number is normal for a modern service',
        b: 'That percentile promises are rarely published at all',
        c: 'That almost nobody promises single-digit milliseconds',
        e: 'That the promise is fine if the service is internal',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Objective Setting'],
        explanation: 'A study mining 75 real published objectives found very few promising response times below ten ' +
            'milliseconds at the 90th percentile or above. It is not impossible, and it is unusual enough that the ' +
            'evidence has to come from your own system rather than from what sounds ambitious.'
    },
    {
        question: 'Why do latency-sensitive services run with spare capacity?',
        a: 'To absorb traffic spikes without adding instances',
        b: 'To leave room for the monitoring agents to run',
        c: 'Because queueing delay grows sharply near saturation',
        e: 'Because autoscaling needs headroom to react in time',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Utilisation'],
        explanation: 'Strict tail-latency requirements measurably limit how densely a fleet can be packed, which is ' +
            'why latency-critical workloads are provisioned unlike throughput ones. The headroom is not slack, it ' +
            'is what the tail objective is bought with.'
    },
    {
        setup: 'A user loads your application once and then clicks through it for ten minutes.',
        question: 'What does a page-load objective cover?',
        a: 'The whole session, since load time predicts the rest',
        b: 'The slowest interaction in the session',
        c: 'The first moment, and nothing after it',
        e: 'Everything except requests served from cache',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'User Experience'],
        explanation: 'Studies of interactive applications find the experience is a series of waits rather than one, ' +
            'and that perceived quality tracks that series rather than the first load. An objective on page load ' +
            'can be comfortably met by an application that feels slow for the following ten minutes.'
    },
    {
        setup: 'The same alert reaches you four times in an hour for one ongoing problem.',
        question: 'What does the evidence predict about your response?',
        a: 'You will respond faster each time through familiarity',
        b: 'Your response will be unchanged across the four',
        c: 'Your acceptance of it drops with each repeat',
        e: 'You will escalate it after the second occurrence',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Repetition'],
        explanation: 'In clinical decision support, acceptance fell by around 30 percent for each additional alert ' +
            'within the same encounter, and repetition rather than elapsed time was what drove it. That is a ' +
            'different setting from a paging rota, and the mechanism is worth knowing before designing one.'
    },
    {
        setup: 'A manager proposes a leaderboard of engineer activity to raise output.',
        question: 'What does the research on monitoring people say?',
        a: 'It improves output where the metrics are chosen well',
        b: 'It improves output only for co-located teams',
        c: 'No performance benefit, and more stress',
        e: 'It has not been studied outside factory settings',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Monitoring People'],
        explanation: 'A meta-analysis of 94 samples covering over 23,000 workers found no evidence that electronic ' +
            'performance monitoring improves performance, and found it associated with more stress regardless of how ' +
            'it was done. Transparent and less invasive monitoring produced better attitudes, not better output.'
    },
    {
        setup: 'A new check is accurate 999 times in a thousand and runs across every service.',
        question: 'What should you plan for?',
        a: 'An occasional false alert, at a tolerable rate',
        b: 'No false alerts worth planning around',
        c: 'A steady stream, because the rate multiplies',
        e: 'False alerts clustered around deploy windows',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Multiplicity'],
        explanation: 'A false positive rate that reads as negligible accumulates once a detector runs continuously ' +
            'across many features or services. Corrections for the multiplicity reduce the noise and cost ' +
            'true-positive sensitivity, which is a trade-off rather than a setting to be tuned away.'
    },
    {
        question: 'Who usually notices an outage first?',
        a: 'The on-call engineer, from an automated alert',
        b: 'The platform team, from infrastructure metrics',
        c: 'Customers, more often than the owning team',
        e: 'The deployment system, from a failing health check',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Detection'],
        explanation: 'A survey across more than 70 organisations found incidents commonly discovered by clients ' +
            'rather than by the owners of the application. That is reported practice rather than a measured ' +
            'detection rate, and it is a useful corrective to assuming your alerting is the thing that finds ' +
            'problems.'
    },
    {
        setup: 'A tool suggests a likely cause for each new incident as it opens.',
        question: 'How should the on-call engineer use it?',
        a: 'As the diagnosis, unless it looks obviously wrong',
        b: 'As a second opinion after they finish investigating',
        c: 'As a starting point that narrows where to look',
        e: 'Not at all, since automated guesses mislead',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Automation'],
        explanation: 'Automated root cause analysis over a year of real incidents reached about 0.77 accuracy ' +
            'against the recorded category. That is useful for routing and for narrowing a search, and it is not a ' +
            'diagnosis. The recorded category is itself a simplification of what produced the incident.'
    },
    {
        setup: 'Your runbook for a common alert has three steps and none of them help tonight.',
        question: 'What does that say about runbooks?',
        a: 'That they are worth less than the effort of writing them',
        b: 'That they should be replaced with automated remediation',
        c: 'That they help on average and are often incomplete',
        e: 'That they go out of date faster than anyone maintains',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Runbooks'],
        explanation: 'A study of over four thousand troubleshooting guides with feedback from four hundred on-call ' +
            'engineers found them widely used and measurably reducing mitigation effort, alongside a taxonomy of ' +
            'quality gaps. Both are true, so the right expectation is help rather than an answer.'
    },
    {
        setup: 'You write an alert that greps for a specific phrase in a log line.',
        question: 'What is the risk you have taken on?',
        a: 'The grep will be slow once log volume grows',
        b: 'The alert cannot include structured context',
        c: 'Someone will reword the line and break it',
        e: 'The phrase may appear in unrelated services',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Coupling'],
        explanation: 'Between a fifth and nearly half of logging statements change over their lifetime, often within ' +
            'days of being written, and nobody consults the people matching on them. An alert keyed to prose is ' +
            'coupled to a string that its author does not think of as an interface.'
    },
    {
        question: 'What should an alert match on instead of log wording?',
        a: 'The severity level and the name of the service',
        b: 'A regular expression tolerant of small edits',
        c: 'A stable event identifier the code promises to keep',
        e: 'The file and line number where the log was written',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Stability'],
        explanation: 'Research on log stability recommends that anything downstream choose deliberately which ' +
            'statements to depend on, because the text changes without warning. An identifier the emitting code ' +
            'commits to is a contract, and a sentence that happens to be stable this month is not.'
    },
    {
        setup: 'A tool suggests where to add logging and its suggestions look reasonable.',
        question: 'What does that tell you about your codebase?',
        a: 'That the logging is already close to complete',
        b: 'That the tool was trained on similar projects',
        c: 'That log placement follows unwritten regularities',
        e: 'That the code follows a very standard structure',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Conventions'],
        explanation: 'Models trained on two large industrial systems predicted where a logging statement belongs ' +
            'with up to 90 percent F-score, despite developers reporting no shared guideline. The regularity is ' +
            'real and tacit, which means it can be learned and has never been agreed.'
    },
    {
        setup: 'Adding one label to a metric multiplies the number of stored series.',
        question: 'What does that do to your queries?',
        a: 'Nothing, since queries filter on the label anyway',
        b: 'It slows writes but leaves read time unchanged',
        c: 'It slows them, because access time follows cardinality',
        e: 'It slows only the queries that group by that label',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Cardinality'],
        explanation: 'Access time in a time-series store rises with the cardinality of the data and the number of ' +
            'measurements, which historically pushed teams to keep fewer metrics at lower frequency. The cost lands ' +
            'on the read path, so buying more storage does not buy the query time back.'
    },
    {
        question: 'What lets a monitoring system answer queries in milliseconds?',
        a: 'Indexing every label combination in advance',
        b: 'Precomputing the aggregates dashboards ask for',
        c: 'Compressing the recent window enough to hold in memory',
        e: 'Sharding the data by service across many nodes',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Compression'],
        explanation: 'Delta-of-delta timestamps with exclusive-or compressed values shrank one production store by ' +
            'around ten times, which is what made keeping the recent window in memory affordable. Query latency ' +
            'fell dramatically as a result, so the compression bought speed rather than costing it.'
    },
    {
        setup: 'Your organisation runs monitoring on a stack that is years behind the market.',
        question: 'How unusual is that in industry?',
        a: 'Unusual, most organisations run current tooling',
        b: 'Unusual outside of heavily regulated industries',
        c: 'Common, because better tooling costs real investment',
        e: 'Common only where there is no dedicated ops team',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Practice'],
        explanation: 'A survey across more than seventy organisations found industrial monitoring commonly done with ' +
            'crude technology despite a capable market, with the investment required given as the reason. The gap ' +
            'between what exists and what is running is the normal condition rather than a local failing.'
    },
    {
        setup: 'A report ranks your services by how many log lines they emit per request.',
        question: 'What should you not conclude from it?',
        a: 'That the noisiest services are worth investigating',
        b: 'That some services log more than they need to',
        c: 'That the quietest services are the healthiest ones',
        e: 'That log volume varies more than the team expected',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Correlation'],
        explanation: 'Files carrying more logging show higher post-release defect densities, and the direction is ' +
            'not established. The reading the authors give is that developers log where they are concerned, so ' +
            'quiet code is not demonstrated to be safe code, it is code nobody worried about while writing it.'
    },
    {
        setup: 'The same error message appears in your logs from three different code paths.',
        question: 'What does that cost you during an incident?',
        a: 'Storage, because the message is repeated three times',
        b: 'Parsing accuracy in the log pipeline downstream',
        c: 'The ability to tell which path actually ran',
        e: 'Confidence that the error is genuinely occurring',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Duplication'],
        explanation: 'Duplicate logging statements are a recognised smell, and a manual study found 83 percent of ' +
            'the problematic instances inside cloned code. The practical harm arrives during an incident, when the ' +
            'message you are reading cannot distinguish between the paths that could have produced it.'
    },
    {
        setup: 'You want to keep the failing spans and drop most of the routine ones.',
        question: 'What must survive that reduction?',
        a: 'The absolute timestamps on every retained span',
        b: 'At least one complete trace per service pair',
        c: 'The structure linking the spans you kept',
        e: 'The sampling decision recorded on each span',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Span Sampling'],
        explanation: 'Span-level sampling that preserves trace structure cut stored volume by about 81 percent while ' +
            'keeping around 98 percent of faulty spans, and improved downstream root cause analysis. A bag of spans ' +
            'without their parent relationships is much harder to read than a smaller number of whole traces.'
    },
    {
        setup: 'Your objective is written to be safe under the worst plausible conditions.',
        question: 'What has that made harder?',
        a: 'Comparing the objective against a competitor',
        b: 'Measuring it accurately during normal operation',
        c: 'Using it to describe what normal behaviour is',
        e: 'Renegotiating it when the service improves',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Definition'],
        explanation: 'Existing cloud objectives are argued to be written to defend against corner cases rather than ' +
            'to define normal behaviour, which is part of why they are surprisingly hard to define and easy to ' +
            'misread. An objective built for the worst case tells nobody what to expect on an ordinary day.'
    },
    {
        setup: 'A dashboard scores your service against a named quality metric from the literature.',
        question: 'What is worth knowing about that metric?',
        a: 'Whether it is normalised for service size',
        b: 'Whether it is comparable across cloud providers',
        c: 'Whether it has ever been empirically validated',
        e: 'Whether it can be computed from your existing data',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Metric Validity'],
        explanation: 'A review of 470 metric operationalizations across 84 studies found only around ten percent ' +
            'empirically validated, with most addressing performance efficiency. A metric can be named, published ' +
            'and widely used without anyone having shown it measures the property it claims.'
    },
    {
        setup: 'Your service depends on a managed queue and a managed database.',
        question: 'What does that bound about your availability?',
        a: 'Nothing, if you retry against both dependencies',
        b: 'Only the latency, since availability is independent',
        c: 'Your ceiling, unless you isolate yourself from them',
        e: 'Only the periods when both are degraded at once',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Dependencies'],
        explanation: 'Failure data across web, cloud and gaming services shows high-level user-facing services ' +
            'failing less often than the low-level infrastructure beneath them, which is attributed to fault ' +
            'tolerance at the higher layer. Without that isolation your objective inherits your dependencies.'
    },
    {
        setup: 'An alert has fired daily for a month and the team still reads it each time.',
        question: 'What does the evidence predict will happen?',
        a: 'Nothing, since responders adapt to a steady rate',
        b: 'Response will improve as the pattern becomes familiar',
        c: 'Acceptance will fall as the repeats accumulate',
        e: 'The alert will be muted before anyone stops reading',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Repetition'],
        explanation: 'Studies of decision-support alerts found repeats for the same subject, rather than elapsed ' +
            'time, driving down acceptance. Newly deployed alerts did not show a decline over time on their own, so ' +
            'the mechanism is repetition rather than familiarity.'
    },
    {
        question: 'What makes an alert more likely to be ignored?',
        a: 'Arriving outside working hours rather than inside',
        b: 'Being routed to a shared inbox instead of a person',
        c: 'Being designed badly, and norms that permit dismissal',
        e: 'Coming from a system the team did not choose',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Alert Design'],
        explanation: 'Reviews of alert fatigue describe it as a continuum rather than a switch, arising from the ' +
            'design and clinical relevance of the alerts and from institutional norms as much as from raw volume. ' +
            'Volume is the visible half and design is the half you can change.'
    },
    {
        setup: 'A security team says their analysts miss real threats among the alert volume.',
        question: 'How well documented is that problem?',
        a: 'Anecdotally, with little published research behind it',
        b: 'Only in vendor material promoting triage products',
        c: 'Well, including reviews of causes and consequences',
        e: 'Only for very large operations centres',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Evidence Base'],
        explanation: 'Alert fatigue in security operations centres is documented in surveys and reviews as a cause ' +
            'of overlooked critical threats and of analyst burnout, with a literature on mitigation through ' +
            'automation and triage. It is one of the two settings where the effect has actually been studied.'
    },
    {
        setup: 'A review concludes that the cause was a deploy that went out at nine.',
        question: 'What is likely to be missing from that conclusion?',
        a: 'The name of the engineer who approved the deploy',
        b: 'The exact minute the first error was recorded',
        c: 'The other conditions that let the deploy break things',
        e: 'A comparison with previous deploys that succeeded',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Contributing Factors'],
        explanation: 'Analysis of over two thousand incidents found a single root-cause label inadequate for ' +
            'capturing what produced an incident, and manual single-label practice error-prone. A deploy is usually ' +
            'the trigger rather than the whole explanation of why the system was fragile enough to break.'
    },
    {
        setup: 'Every action item from your last review names the specific service that failed.',
        question: 'What has the review probably not addressed?',
        a: 'Whether the service should exist in that form',
        b: 'Whether the incident was severe enough to review',
        c: 'Whether other services share the same weakness',
        e: 'Whether the response itself could have been faster',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Action Items'],
        explanation: 'An analysis of 359 action items across 75 public incident reports found them scoped narrowly ' +
            'to the incident that produced them, and mostly aimed at performance efficiency and reliability. ' +
            'Addressing the instance is necessary and it leaves every sibling with the same flaw untouched.'
    },
    {
        setup: 'A setting was changed to a value that is valid but means something unexpected.',
        question: 'What kind of misconfiguration is that?',
        a: 'A constraint violation caught too late',
        b: 'A resource that was not available at start-up',
        c: 'A misreading of what the setting actually means',
        e: 'An integration error between two components',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Misconfiguration'],
        explanation: 'A study of 772 real misconfiguration issues classifies causes as constraint violation, ' +
            'resource unavailability, component integration error, and misinterpretation of configuration ' +
            'semantics. The last is the one validation cannot catch, because the value is legal and the meaning was ' +
            'misunderstood.'
    },
    {
        setup: 'A pull request changes twenty log messages and no behaviour.',
        question: 'How should a reviewer treat it?',
        a: 'Approve it quickly, since no behaviour changed',
        b: 'Reject it, because log churn adds risk for nothing',
        c: 'Review it properly, since this is normal log maintenance',
        e: 'Ask for it to be split from the feature work first',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Review'],
        explanation: 'A study across Apache projects found a higher share of logging changes were quality edits than ' +
            'were co-changes with features. Log wording is what a responder reads at three in the morning, so a ' +
            'change to twenty of them is a change to twenty diagnostic tools.'
    },
    {
        question: 'Where in a codebase would you expect to find logging?',
        a: 'Concentrated in the error handling and start-up paths',
        b: 'Concentrated in the modules that changed most recently',
        c: 'Thinly spread across the large majority of files',
        e: 'Concentrated in the services that face the internet',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Prevalence'],
        explanation: 'In one large system logging accounted for about 3.73 percent of source lines while appearing ' +
            'in 72.36 percent of files. It is thin and nearly universal, which is why logging conventions are hard ' +
            'to change and easy to violate without anyone noticing.'
    },
    {
        setup: 'Your metrics compress far better than a published benchmark predicted.',
        question: 'What is the likely reason?',
        a: 'Your compression settings are more aggressive',
        b: 'Your metrics have lower precision than the benchmark',
        c: 'Monitoring data repeats more than benchmark data does',
        e: 'Your storage layer deduplicates before compressing',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Data Shape'],
        explanation: 'Application monitoring data is far more repetitive than the finance and meteorology datasets ' +
            'compressors are usually benchmarked on, with long runs of unchanging values. Published ratios from ' +
            'those benchmarks under-predict what monitoring data achieves.'
    },
    {
        question: 'What made keeping recent monitoring data in memory practical?',
        a: 'Cheaper memory relative to disk over the last decade',
        b: 'Storing only the aggregates that dashboards request',
        c: 'Encodings that cut the footprint by around tenfold',
        e: 'Discarding any series that nobody has queried',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Compression'],
        explanation: 'Delta-of-delta timestamps with exclusive-or compressed values reduced one production store by ' +
            'roughly ten times, which is what put the recent window in memory. Query latency then fell by a large ' +
            'factor, so the encoding bought responsiveness rather than costing it.'
    },
    {
        setup: 'You benchmark your monitoring against what the market offers and fall short.',
        question: 'How should you interpret that gap?',
        a: 'As a sign your team is behind its peers',
        b: 'As a reason to switch vendors this quarter',
        c: 'As the normal industrial position, not an outlier',
        e: 'As evidence the tooling budget is too small',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Practice'],
        explanation: 'A survey across more than seventy organisations found industrial monitoring commonly done with ' +
            'crude technology despite a capable market, with the investment required given as the reason. The gap ' +
            'is the normal condition and it is still worth closing where it costs you incidents.'
    },
    {
        setup: 'Your log volume must fall by half and nobody will agree which levels to disable.',
        question: 'What is another way to frame the decision?',
        a: 'Disable the noisiest service and revisit it later',
        b: 'Halve the retention window instead of the volume',
        c: 'Set a volume budget and filter what fits inside it',
        e: 'Sample uniformly until the volume target is reached',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Budgets'],
        explanation: 'Cost-aware logging takes a maximum volume per interval and decides what to emit against it in ' +
            'two phases, discarding the clearly irrelevant and keeping the useful within budget. It moves the ' +
            'argument from which level to disable to what fits, which is a question with an answer.'
    },
    {
        setup: 'A log defect is fixed by an engineer from another team entirely.',
        question: 'What does that say about logging in the codebase?',
        a: 'That the other team has better logging expertise',
        b: 'That the original author has left the company',
        c: 'That logging has no clear owner, which is usual',
        e: 'That the defect was trivial enough for anyone to fix',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Ownership'],
        explanation: 'A study of log-related issues found the person fixing one is often neither the author of the ' +
            'statement nor the owner of the method containing it. Maintaining logs is harder without clear experts, ' +
            'which is part of why these defects go unreported for so long.'
    },
    {
        setup: 'You are asked to design tracing from scratch for a large microservice estate.',
        question: 'What does industrial practice suggest as a starting point?',
        a: 'Whatever the incumbent cloud provider recommends',
        b: 'A design tailored to your specific service topology',
        c: 'The pipeline shape that most large organisations reach',
        e: 'A minimal setup, expanded once teams ask for more',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Convergence'],
        explanation: 'An industrial survey of ten companies found large microservice systems commonly adopting a ' +
            'tracing and analysis pipeline of the same broad shape, with implementations differing in their ' +
            'trade-offs. Starting from the converged shape and choosing your trade-offs is cheaper than inventing ' +
            'the shape.'
    },
    {
        setup: 'Your sampler decides which traces to keep as the first request arrives.',
        question: 'What would deciding later buy you?',
        a: 'A lower and far more predictable agent overhead',
        b: 'Traces that are complete rather than merely partial',
        c: 'Far more of the traces that turn out to matter',
        e: 'The ability to guarantee an exact sampling rate',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Sampling Order'],
        explanation: 'Deciding before anything has analysed the data discards records whose diagnostic value is ' +
            'unknown. A framework running a lightweight analysis over the full stream first captured 71 percent of ' +
            'critical traces at a 2.5 percent sampling rate, against far lower figures for sample-first methods.'
    },
    {
        setup: 'A dashboard scores your service against a metric nobody has validated.',
        question: 'What is the safest reading of that score?',
        a: 'It is directionally correct even if imprecise',
        b: 'It is valid for comparison across your own services',
        c: 'It measures something, and possibly not what it says',
        e: 'It is useful as long as the trend is what you watch',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Metric Validity'],
        explanation: 'A review of 470 cloud quality metric operationalizations found only around ten percent had ' +
            'been empirically validated. An unvalidated metric is a number produced by a defined procedure, which ' +
            'is not the same as a measurement of the property it is named after.'
    },
    {
        setup: 'You want published guidance on running service level agreements in practice.',
        question: 'What will you mostly find?',
        a: 'Industrial case studies from large providers',
        b: 'Standards defining a common set of metrics',
        c: 'Academic work, with concrete metrics scarce',
        e: 'Vendor documentation covering the common patterns',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Evidence Base'],
        explanation: 'A systematic mapping of 328 studies found approaches to managing agreements applied mostly in ' +
            'academic or controlled experiments rather than real industrial settings, with concrete metrics for ' +
            'assessing quality of service scarce. The field is less settled than the vocabulary suggests.'
    },
    {
        setup: 'A latency figure arrives with no description of how the load was generated.',
        question: 'What should you ask for first?',
        a: 'The hardware the measurement was taken on',
        b: 'The percentile and the window it covers',
        c: 'The load tester and how results were aggregated',
        e: 'Whether the system was warmed before measuring',
        mmr: 100,
        tags: ['SLOs & Error Budgets', 'Measurement'],
        explanation: 'Work on rigorous tail measurement identifies poor load-tester design, statistically inaccurate ' +
            'aggregation and improper attribution as recurring faults producing misleading conclusions. Those ' +
            'details decide whether the number means anything, and they are the ones usually omitted.'
    },
    {
        setup: 'Your team wants to report whether alerting is getting better over time.',
        question: 'What has to exist before that report is meaningful?',
        a: 'A target for the number of alerts per week',
        b: 'Agreement on which alerts count as actionable',
        c: 'A baseline response rate to compare against',
        e: 'A record of which alerts were escalated',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Measurement'],
        explanation: 'Reviews found alert fatigue poorly operationalised, with most studies falling back on ' +
            'quantity, override rate and acceptance rate. The recommended measure is a sustained decrease in ' +
            'appropriate response against an established baseline, and establishing one is the step usually ' +
            'skipped.'
    },
    {
        question: 'Which on-call practice has some supporting evidence behind it?',
        a: 'Shorter rotations with more frequent handovers',
        b: 'Pairing an experienced engineer with a newer one',
        c: 'Training, education and protected rest periods',
        e: 'Rotating the pager between whole teams weekly',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Interventions'],
        explanation: 'A systematic review of on-call fatigue management found very little research beyond ' +
            'prescriptive hours limits, with training, education and call management such as protected naps ' +
            'carrying some support. Most other common practices have simply not been evaluated.'
    },
    {
        setup: 'A detector reports a near-perfect score under a well-known benchmark metric.',
        question: 'What is worth checking about that metric?',
        a: 'Whether it weights early detection appropriately',
        b: 'Whether it accounts for the class imbalance',
        c: 'Whether random scores would also do well under it',
        e: 'Whether it was designed for this kind of data',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Evaluation'],
        explanation: 'A comparison of over twenty anomaly-detection evaluation metrics under genuine, random and ' +
            'oracle detection found several widely used ones showing limited resistance to random-score inflation. ' +
            'If randomness scores nearly as well, the number describes the metric rather than the detector.'
    },
    {
        setup: 'Your review template asks for the root cause and a list of contributing factors.',
        question: 'Which of the two is better supported by research?',
        a: 'Root cause, since it drives the corrective action',
        b: 'Both equally, as they capture different levels',
        c: 'Contributing factors, since one cause is inadequate',
        e: 'Neither, since categories should come from the incident',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Contributing Factors'],
        explanation: 'Analysis of over two thousand incidents across more than four hundred services found a single ' +
            'root-cause label error-prone and inadequate for capturing what produced an incident. The list of ' +
            'contributing factors is the part you can actually act on.'
    },
    {
        setup: 'Your organisation writes excellent reviews and the same failures keep happening.',
        question: 'What does the research say about that combination?',
        a: 'It suggests the reviews are not being read widely',
        b: 'It suggests the wrong incidents are being reviewed',
        c: 'It is expected, since learning rarely becomes change',
        e: 'It suggests the failures are genuinely unavoidable',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Follow-through'],
        explanation: 'Research into how teams learn from failure found that taking what was learned and turning it ' +
            'into a reliability improvement is not straightforward, even with established processes and tool ' +
            'support. Writing the lesson and changing the system are separate pieces of work with separate owners.'
    },
    {
        setup: 'A review records what the system did and omits what the responders understood.',
        question: 'What has that report lost?',
        a: 'The evidence needed if the incident is disputed',
        b: 'The timeline that other teams will want to read',
        c: 'Much of what the failure could teach about reliability',
        e: 'The basis for estimating how long recovery took',
        mmr: 100,
        tags: ['Incident Response & Debugging', 'Human Factors'],
        explanation: 'A qualitative analysis of 89 failures across 70 incident reports found what is learned about ' +
            'the role of people forming a substantial part of what is learned about reliability. A system includes ' +
            'the people operating it, and only the written review can record that half.'
    }
];
exports.default = onCallDeveloperQuestions;
