"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const serviceOwnerQuestions = [
    {
        setup: 'A metric is labelled with the customer id, and there are two million customers.',
        question: 'What have you done?',
        a: 'Improved the granularity usefully',
        b: 'Made the metric slower to query',
        c: 'Created a cardinality explosion that can take down the metrics backend',
        e: 'Nothing, labels are free',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Labels'],
        explanation: 'Every distinct label combination is a separate time series stored and indexed forever, so an ' +
            'unbounded label multiplies your storage and memory by its cardinality. Per-customer detail belongs in ' +
            'logs or traces, which are queried on demand rather than kept as live series. This is the single most ' +
            'common way teams break their own monitoring.'
    },
    {
        question: 'What distinguishes an SLI from an SLO?',
        a: 'An SLI is internal and an SLO is contractual',
        b: 'They are the same measurement',
        c: 'The SLI is the measurement, the SLO is the target you hold it to',
        e: 'An SLO is measured and an SLI is estimated',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Definitions'],
        explanation: 'The indicator is a number — the proportion of requests served under 300 ms — and the objective ' +
            'is the line you draw on it, such as 99.9% over 30 days. An SLA is the third term: the contractual ' +
            'consequence, usually set looser than the internal objective so you notice before a customer does.'
    },
    {
        setup: 'You are asked to alert when CPU exceeds 80%.',
        question: 'What is wrong with that alert?',
        a: 'The threshold is too low',
        b: 'CPU cannot be measured reliably',
        c: 'It alerts on a cause that may harm nobody, instead of on user-visible harm',
        e: 'It should be a gauge, not a counter',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Symptom Alerting'],
        explanation: 'High CPU on a service meeting its latency objective is a machine doing its job, and paging for ' +
            'it burns attention. Alerting on symptoms — error rate, latency, budget burn — pages when users are ' +
            'affected and stays quiet otherwise. Cause metrics belong on the dashboard you open after the page.'
    },
    {
        question: 'What does an error budget give a team?',
        a: 'Permission to ignore incidents',
        b: 'A cap on the number of deploys',
        c: 'A quantified allowance of unreliability, and a rule for what to do when it runs out',
        e: 'A way to charge for downtime',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Error Budgets'],
        explanation: 'A 99.9% objective is an explicit statement that 0.1% is acceptable, which converts arguments ' +
            'about "is it reliable enough" into arithmetic. The half that gives it teeth is the agreed consequence of ' +
            'exhausting it, usually freezing feature work until reliability is repaid.'
    },
    {
        setup: 'Traces are sampled at 1% and you need the trace for a specific failed request.',
        question: 'What is the problem, and the usual answer?',
        a: 'No problem, 1% is representative',
        b: 'Raise sampling to 100%',
        c: 'Head sampling decided before the outcome was known; tail sampling keeps the interesting ones',
        e: 'Traces cannot be sampled',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Sampling'],
        explanation: 'Deciding at the start of the request throws away exactly the traces you later want, because ' +
            'failure and slowness are rare. Tail-based sampling buffers the spans and decides once the outcome is ' +
            'known, keeping every error and slow request plus a sample of the rest. It costs more to run.'
    },
    {
        question: 'What is a histogram metric good for that a gauge is not?',
        a: 'Recording the current value',
        b: 'Counting events',
        c: 'Answering percentile questions about a distribution',
        e: 'Tracking values that decrease',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Histograms'],
        explanation: 'A histogram accumulates counts into buckets, so p99 latency can be estimated from the buckets ' +
            'and aggregated across instances. A gauge sampled every fifteen seconds sees fifteen seconds of behaviour ' +
            'and nothing about the requests in between. The cost is bucket cardinality, so bucket boundaries deserve ' +
            'thought.'
    },
    {
        setup: 'An incident is resolved by restarting the service and nobody knows why it broke.',
        question: 'What is the risk of closing it there?',
        a: 'The metrics will be wrong',
        b: 'The restart may have corrupted state',
        c: 'The cause is still present and will recur, with the same time spent again',
        e: 'The SLO cannot be recalculated',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Mitigation'],
        explanation: 'A restart clears the symptom and leaves the mechanism intact, so the same page arrives next ' +
            'week with the same investigation. Capturing state before the restart — a heap dump, the goroutine ' +
            'profile, the current connections — is what makes the follow-up possible at all. Mitigate first, but ' +
            'collect while you do.'
    },
    {
        question: 'Why should logs never contain credentials or tokens?',
        a: 'They make the lines too long',
        b: 'They break structured parsing',
        c: 'Logs are widely readable, retained for months and shipped to third parties',
        e: 'They cannot be indexed',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Sensitive Data'],
        explanation: 'A log line is one of the least protected artefacts a system produces: broad read access, long ' +
            'retention, and usually an external aggregator. A secret written there must be treated as disclosed and ' +
            'rotated. Redaction belongs at the logger, not in the reviewer\'s memory.'
    },
    {
        setup: 'A dashboard has forty panels and nobody can say which one matters during an incident.',
        question: 'What is the fix?',
        a: 'Add a summary panel at the top',
        b: 'Split it into forty dashboards',
        c: 'Lead with the handful of signals that define the service being healthy',
        e: 'Colour the panels by severity',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Dashboards'],
        explanation: 'Under pressure the useful dashboard answers "is it broken and where" in a few seconds, which ' +
            'means a small number of signals — traffic, errors, latency, saturation — with the detail a click away. ' +
            'Forty panels is an archive, not an instrument, and the archive is worth keeping somewhere else.'
    },
    {
        question: 'What is the point of instrumenting a service before it has a problem?',
        a: 'It satisfies compliance',
        b: 'It makes the code self-documenting',
        c: 'You cannot add instrumentation to an outage that is already happening',
        e: 'It reduces the need for tests',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Instrumentation'],
        explanation: 'During an incident the only data you have is the data you were already collecting, and shipping ' +
            'a new metric means a deploy in the middle of a fire. The corollary is that instrumentation should be ' +
            'part of the feature, not a follow-up ticket, and this is what "observability by design" is asking for.'
    },
    {
        setup: 'A dashboard you rely on breaks after a routine refactor that changed no behaviour.',
        question: 'What most likely broke it?',
        a: 'The dashboard was querying a deprecated backend',
        b: 'The refactor changed a metric name deliberately',
        c: 'It was keyed on log text, and log statements are edited far more often than people expect',
        e: 'The dashboard cache was not invalidated',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Coupling'],
        explanation: 'Between a fifth and nearly half of logging statements change during their lifetime, and the ' +
            'median time from writing one to first editing it is measured in days rather than years. Anything ' +
            'downstream that matches on the text of a log line is coupled to a string nobody thinks of as an ' +
            'interface.'
    },
    {
        question: 'What should a log-processing tool key on if it wants to keep working?',
        a: 'The full message text, which is the most specific',
        b: 'The file and line number that emitted it',
        c: 'A stable identifier the emitting code commits to, rather than the prose',
        e: 'The severity level, which rarely changes',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Stability'],
        explanation: 'Log statements are edited without consulting whoever consumes them, which is why tools built ' +
            'on message text break quietly. Research on log stability recommends that tool authors choose which ' +
            'statements to depend on deliberately. An event id or a structured field is a promise; a sentence is ' +
            'not.'
    },
    {
        setup: 'You are asked to turn on tracing for every request in a busy service.',
        question: 'What should you say about the cost?',
        a: 'It is negligible with a modern agent',
        b: 'It costs storage but not runtime',
        c: 'It is measurable in throughput and latency, and depends heavily on configuration',
        e: 'It only matters for serverless workloads',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Tracing Overhead'],
        explanation: 'Measurements of common tracing frameworks report throughput reductions between roughly 19 and ' +
            '80 percent and latency increases up to about 175 percent, depending on the application and the ' +
            'environment. The largest single contributor is serialising the trace data for export, not the act of ' +
            'recording a span.'
    },
    {
        question: 'What does it mean to give logging a budget rather than a level?',
        a: 'Capping the money spent on the log vendor each month',
        b: 'Setting the log level per environment instead of globally',
        c: 'Bounding the volume emitted per interval and deciding what fits inside it',
        e: 'Rotating log files on a fixed schedule',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Budgets'],
        explanation: 'A level is a property of a statement and a budget is a property of the system. Cost-aware ' +
            'logging mechanisms take a maximum volume per interval and filter against it, discarding the less ' +
            'useful and keeping the rest. The evaluated result was controlled overhead without losing diagnostic ' +
            'value.'
    },
    {
        setup: 'Your metrics queries slow down as the service grows, though each query looks simple.',
        question: 'What is the most likely cause?',
        a: 'The queries need better indexes',
        b: 'The retention window has grown too long',
        c: 'The number of distinct series has grown, and access time rises with it',
        e: 'The dashboards are polling too frequently',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Series Count'],
        explanation: 'Time-series stores degrade as the count of distinct measurements rises and again on queries ' +
            'that span many metrics at once. The historical consequence is that teams respond by keeping fewer ' +
            'metrics at lower frequency, which is a real cost paid to keep queries answerable.'
    },
    {
        setup: 'Your sampler keeps 1% of traces, chosen before anything looks at them.',
        question: 'What is the structural weakness?',
        a: 'One percent is too low a rate for any system',
        b: 'Random selection is biased toward long traces',
        c: 'The decision is made before the diagnostic value of the trace is known',
        e: 'It cannot preserve the parent-child structure of a trace',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Sampling'],
        explanation: 'Sampling before analysis is the default and it discards data without knowing what will matter. ' +
            'Frameworks that run a lightweight analysis over the full stream first, and then decide, retain far ' +
            'more of the critical material at the same nominal rate. The rate is not the problem, the ordering is.'
    },
    {
        setup: 'A log line has been printing a misleading message for about a year.',
        question: 'What does that suggest about log defects generally?',
        a: 'They are rare, so this one is unusual',
        b: 'They are caught quickly once they occur',
        c: 'They sit unreported for a long time and are then fixed quickly',
        e: 'They are usually introduced by library upgrades',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Log Defects'],
        explanation: 'A study of log-related issues found a median of around 320 days between a defective logging ' +
            'statement appearing and being reported, and a median of about five days from report to fix. Nobody ' +
            'owns reading the logs when nothing is wrong, so the defect waits for an incident to expose it.'
    },
    {
        question: 'How is trace data actually analysed in industry?',
        a: 'Mostly by machine learning models over the trace stream',
        b: 'Mostly by automated root cause tools built into the platform',
        c: 'Mostly by looking at it, supported by statistics over the traces',
        e: 'Mostly by replaying traces against a test environment',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Practice'],
        explanation: 'An industrial survey across ten companies running large microservice systems found ' +
            'visualisation and statistical metrics to be the common means of trace analysis, with machine learning ' +
            'and data mining seldom used. The gap between what is published and what is operated is worth knowing ' +
            'before buying either.'
    },
    {
        setup: 'You can either remove three rare slow code paths or add capacity to shorten queues.',
        question: 'Which more often helps the tail?',
        a: 'Removing the slow paths, since they are the cause',
        b: 'Neither, the tail is set by the network',
        c: 'Shortening the queues, because most of the tail is waiting rather than executing',
        e: 'Both equally, they address the same thing',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Queueing'],
        explanation: 'Because slow requests block the ones behind them, the bulk of a measured tail is ordinary work ' +
            'that waited. Work on queueing behaviour therefore often returns more than hunting the individual ' +
            'hiccup. The slow paths still deserve fixing, they are just not where the tail mostly comes from.'
    },
    {
        question: 'Why should you distrust a tail latency number produced by a load test?',
        a: 'Load tests cannot generate enough traffic',
        b: 'Tail latency can only be measured in production',
        c: 'Load tester design and how results are aggregated commonly bias the tail',
        e: 'Percentiles cannot be computed from sampled data',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Measurement'],
        explanation: 'Work on rigorous tail measurement identifies poor load-tester design, statistically inaccurate ' +
            'aggregation and improper attribution as recurring faults that produce misleading conclusions. The ' +
            'number is not wrong because the system is fast or slow, it is wrong because of how it was taken.'
    },
    {
        setup: 'Your objective covers the first page load of a single-page application.',
        question: 'What does it miss?',
        a: 'The time spent on the server rather than the client',
        b: 'Requests from clients on slow networks',
        c: 'Every interaction after the first, which is most of the session',
        e: 'Errors, which are counted separately',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'User Experience'],
        explanation: 'A user experiences an interactive application as a series of waits, not one. Studies of ' +
            'interactive load time find perceived quality tracks that series, and that first-load metrics deviate ' +
            'from it. An objective on page load can be comfortably met by an application that feels slow all day.'
    },
    {
        setup: 'Two detectors are compared, and the better one is chosen on its detection score.',
        question: 'What has the comparison left out?',
        a: 'How fast each one runs',
        b: 'Whether the training data was representative',
        c: 'How many alerts each produces, which can reverse the ranking',
        e: 'Whether either was tuned by the vendor',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Alert Budget'],
        explanation: 'When detectors are evaluated under a fixed alert budget, meaning the workload a team can ' +
            'actually absorb, no detector dominates and rankings that looked clear under unconstrained metrics can ' +
            'reverse. A detector that finds everything and pages hourly is not better, it is unusable.'
    },
    {
        question: 'Why can a detector score well and still alert badly?',
        a: 'Because its threshold is set too low',
        b: 'Because it was trained on synthetic data',
        c: 'Because scoring counts individual points while an incident is a continuous event',
        e: 'Because it cannot handle seasonality',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Evaluation'],
        explanation: 'Point-level accuracy does not imply event-level detection: a detector can score well on ' +
            'individual timestamps and still fragment one incident into many alerts, or miss its start. Threshold ' +
            'choice and minimum-duration filtering change what is alerted on substantially, independent of the ' +
            'model.'
    },
    {
        setup: 'A check has a false positive rate of one in a thousand and runs on 500 series every minute.',
        question: 'How many false alerts should you expect?',
        a: 'About one false alert a day, which is tolerable',
        b: 'No false alerts, since the rate is negligible',
        c: 'Hundreds a day, because the rate multiplies by everything it runs on',
        e: 'False alerts only during deploys',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Multiplicity'],
        explanation: 'A false positive rate that reads as negligible accumulates once a detector runs continuously ' +
            'across many series. Corrections for the multiplicity do reduce the noise, and they cost true-positive ' +
            'sensitivity, which is the trade-off rather than a bug to be tuned away.'
    },
    {
        setup: 'Research on clinical decision support finds acceptance of an alert drops sharply as repeats rise.',
        question: 'How much of that transfers to a software paging rota?',
        a: 'All of it, an alert is an alert',
        b: 'None of it, the settings are unrelated',
        c: 'It is suggestive, and no equivalent measurement exists for software on-call',
        e: 'Only the parts about night shifts',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Evidence Transfer'],
        explanation: 'The measured alert-fatigue findings come from clinical decision support and from security ' +
            'operations centres. Searches for a software on-call equivalent return a burnout literature that ' +
            'measures workload, culture and role clarity, and does not isolate paging volume. The honest position ' +
            'is that the effect is plausible and unmeasured where you work.'
    },
    {
        setup: 'A postmortem produces action items, all of them about the exact failure that occurred.',
        question: 'What is the weakness in that set?',
        a: 'There are too few of them',
        b: 'They should have been assigned owners',
        c: 'They are scoped to this incident rather than to the class of failure',
        e: 'They should have been prioritised by cost',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Action Items'],
        explanation: 'An analysis of 359 action items from 75 public incident reports found they mostly target ' +
            'performance efficiency and reliability, and mostly consider narrow scenarios tied to the incident that ' +
            'produced them. Fixing this outage is necessary. Fixing the shape of it is what stops the next one.'
    },
    {
        question: 'What most often makes a severe incident last longer than it needs to?',
        a: 'The difficulty of the underlying fault',
        b: 'The number of engineers involved',
        c: 'Gaps in how it is detected and mitigated rather than the fault itself',
        e: 'Waiting for approval to deploy a fix',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Duration'],
        explanation: 'A study of hundreds of high-severity incidents in a large cloud service found the delays sat ' +
            'in the process: how long detection took, how root-causing proceeded, how mitigation was reached. The ' +
            'fault sets the floor on how long an incident lasts and the process usually sets the actual length.'
    },
    {
        question: 'What can tracing that requires no code changes still tell you?',
        a: 'Nothing useful, since it cannot see the application',
        b: 'Only network throughput and packet loss',
        c: 'Where time is going between services, which locates many real anomalies',
        e: 'Everything an instrumented tracer sees, at lower cost',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Instrumentation Cost'],
        explanation: 'A network-level tracing framework requiring no application changes located over seventy ' +
            'critical performance anomalies across more than twenty-six companies and cut troubleshooting from ' +
            'hours to minutes. It cannot see application-internal state, which bounds the claim, and it shows how ' +
            'much is reachable without instrumenting anything.'
    }
];
exports.default = serviceOwnerQuestions;
