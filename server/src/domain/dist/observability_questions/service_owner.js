"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const serviceOwnerQuestions = [
    {
        setup: 'A metric is labelled with the customer id, and there are two million customers.',
        question: 'What have you done?',
        a: 'Improved the granularity of the metric in a useful way',
        b: 'Made the metric a little slower to query than before',
        c: 'Created a cardinality explosion that can take down the metrics backend',
        e: 'Nothing, because labels are free to add to a metric',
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
        b: 'They are the same measurement under two names',
        c: 'The SLI is the measurement and the SLO is its target',
        e: 'An SLO is measured and an SLI is estimated',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Definitions'],
        explanation: 'The indicator is a number, the proportion of requests served under 300 ms, and the objective ' +
            'is the line you draw on it, such as 99.9% over 30 days. An SLA is the third term: the contractual ' +
            'consequence, usually set looser than the internal objective so you notice before a customer does.'
    },
    {
        setup: 'You are asked to alert when CPU exceeds 80%.',
        question: 'What is wrong with that alert?',
        a: 'The threshold is set far too low for this service',
        b: 'CPU utilisation cannot be measured reliably enough to alert on',
        c: 'It alerts on a cause that may harm nobody, not on harm',
        e: 'It should be recorded as a gauge, not a counter',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Symptom Alerting'],
        explanation: 'High CPU on a service meeting its latency objective is a machine doing its job, and paging for ' +
            'it burns attention. Alerting on symptoms such as error rate, latency and budget burn pages when users are ' +
            'affected and stays quiet otherwise. Cause metrics belong on the dashboard you open after the page.'
    },
    {
        question: 'What does an error budget give a team?',
        a: 'Permission to ignore incidents for as long as budget lasts',
        b: 'A cap on the number of deploys each week',
        c: 'A quantified allowance of unreliability, and a rule when it runs out',
        e: 'A way to charge customers for the downtime caused',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Error Budgets'],
        explanation: 'A 99.9% objective is an explicit statement that 0.1% is acceptable, which converts arguments ' +
            'about "is it reliable enough" into arithmetic. The half that gives it teeth is the agreed consequence of ' +
            'exhausting it, usually freezing feature work until reliability is repaid.'
    },
    {
        setup: 'Traces are sampled at 1% and you need the trace for a specific failed request.',
        question: 'What is the problem, and the usual answer?',
        a: 'No problem, because one percent is already a representative sample',
        b: 'Raise the sampling rate to one hundred percent instead',
        c: 'Head sampling decided before the outcome; tail sampling keeps the interesting ones',
        e: 'Traces cannot be sampled without breaking their structure',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Sampling'],
        explanation: 'Deciding at the start of the request throws away exactly the traces you later want, because ' +
            'failure and slowness are rare. Tail-based sampling buffers the spans and decides once the outcome is ' +
            'known, keeping every error and slow request plus a sample of the rest. It costs more to run.'
    },
    {
        question: 'What can a histogram answer that a gauge cannot?',
        a: 'Recording the current value of a changing quantity',
        b: 'Counting how many events have occurred so far',
        c: 'Answering percentile questions about a distribution of values',
        e: 'Tracking values that decrease as well as increase',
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
        a: 'The metrics for the incident window will be wrong',
        b: 'The restart may have corrupted state on the way down',
        c: 'The cause is still there and will recur, costing the same again',
        e: 'The SLO for the period cannot be recalculated afterwards',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Mitigation'],
        explanation: 'A restart clears the symptom and leaves the mechanism intact, so the same page arrives next ' +
            'week with the same investigation. Capturing state before the restart, meaning a heap dump, the goroutine ' +
            'profile and the current connections, is what makes the follow-up possible at all. Mitigate first, but ' +
            'collect while you do.'
    },
    {
        question: 'Why should logs never contain credentials or tokens?',
        a: 'They make the log lines too long to read comfortably',
        b: 'They break structured parsing further down the logging pipeline',
        c: 'Logs are widely readable, retained for months and shipped to third parties',
        e: 'They cannot be indexed by the log search backend',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Sensitive Data'],
        explanation: 'A log line is one of the least protected artefacts a system produces: broad read access, long ' +
            'retention, and usually an external aggregator. A secret written there must be treated as disclosed and ' +
            'rotated. Redaction belongs at the logger, not in the reviewer\'s memory.'
    },
    {
        setup: 'A dashboard has forty panels and nobody can say which one matters during an incident.',
        question: 'What is the fix?',
        a: 'Add a summary panel at the top of the page',
        b: 'Split it into forty smaller single-purpose dashboards',
        c: 'Lead with the few signals that define the service being healthy',
        e: 'Colour the panels by the severity of what they show',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Dashboards'],
        explanation: 'Under pressure the useful dashboard answers "is it broken and where" in a few seconds, which ' +
            'means a small number of signals such as traffic, errors, latency and saturation, with detail a click away. ' +
            'Forty panels is an archive, not an instrument, and the archive is worth keeping somewhere else.'
    },
    {
        question: 'Why instrument a service before it has a problem?',
        a: 'It satisfies a compliance requirement for the service',
        b: 'It makes the code self-documenting for the next reader',
        c: 'You cannot add instrumentation to an outage that is already happening',
        e: 'It reduces the number of tests the service needs',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Instrumentation'],
        explanation: 'During an incident the only data you have is the data you were already collecting, and shipping ' +
            'a new metric means a deploy in the middle of a fire. The corollary is that instrumentation should be ' +
            'part of the feature, not a follow-up ticket, and this is what "observability by design" is asking for.'
    },
    {
        setup: 'A dashboard you rely on breaks after a routine refactor that changed no behaviour.',
        question: 'What most likely broke it?',
        a: 'The dashboard was querying a backend that has been deprecated',
        b: 'The refactor changed a metric name deliberately without warning',
        c: 'It keys on log text, and log statements are edited often',
        e: 'The dashboard query cache was never invalidated afterwards',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Coupling'],
        explanation: 'Between a fifth and nearly half of logging statements change during their lifetime, and the ' +
            'median time from writing one to first editing it is measured in days rather than years. Anything ' +
            'downstream that matches on the text of a log line is coupled to a string nobody thinks of as an ' +
            'interface.'
    },
    {
        question: 'What should a log-processing tool key on to keep working?',
        a: 'The full message text, which is the most specific',
        b: 'The file and line number that emitted it',
        c: 'A stable identifier the emitting code commits to, rather than the prose',
        e: 'The severity level, which changes far less than the text',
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
        a: 'It is negligible with any reasonably modern tracing agent',
        b: 'It costs storage at the backend but not runtime',
        c: 'It is measurable in throughput and latency, and configuration decides how much',
        e: 'It only matters for serverless workloads that scale to zero',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Tracing Overhead'],
        explanation: 'Measurements of common tracing frameworks report throughput reductions between roughly 19 and ' +
            '80 percent and latency increases up to about 175 percent, depending on the application and the ' +
            'environment. The largest single contributor is serialising the trace data for export, not the act of ' +
            'recording a span.'
    },
    {
        question: 'What is a logging budget, as against a log level?',
        a: 'Capping the money spent on the log vendor each month',
        b: 'Setting the log level per environment instead of globally',
        c: 'Bounding the volume emitted per interval and deciding what fits inside it',
        e: 'Rotating log files on a fixed daily schedule',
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
        a: 'The queries need better indexes on the metric names',
        b: 'The retention window has grown too long to scan',
        c: 'The number of distinct series has grown, and access time follows',
        e: 'The dashboards behind them are polling far too frequently',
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
        b: 'Random selection is biased toward the longer traces',
        c: 'The decision is made before the value of the trace is known',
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
        a: 'They are rare, so this one is genuinely unusual',
        b: 'They are caught quickly once they start occurring',
        c: 'They sit unreported for a long time, then get fixed quickly',
        e: 'They are usually introduced by upgrades to logging libraries',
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
        e: 'Mostly by replaying traces against a separate test environment',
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
        b: 'Neither, because the tail is set by the network',
        c: 'Shortening the queues, because most of the tail is waiting',
        e: 'Both equally, since they address the same underlying thing',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Queueing'],
        explanation: 'Because slow requests block the ones behind them, the bulk of a measured tail is ordinary work ' +
            'that waited. Work on queueing behaviour therefore often returns more than hunting the individual ' +
            'hiccup. The slow paths still deserve fixing, they are just not where the tail mostly comes from.'
    },
    {
        question: 'Why distrust a tail latency number from a load test?',
        a: 'Load tests cannot generate enough traffic to matter',
        b: 'Tail latency can only be measured in production',
        c: 'Load tester design and result aggregation commonly bias the tail',
        e: 'Percentiles cannot be computed from sampled request data',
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
        b: 'Requests coming from clients on unusually slow networks',
        c: 'Every interaction after the first, which is most of the session',
        e: 'Errors, which are always counted under a separate objective',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'User Experience'],
        explanation: 'A user experiences an interactive application as a series of waits, not one. Studies of ' +
            'interactive load time find perceived quality tracks that series, and that first-load metrics deviate ' +
            'from it. An objective on page load can be comfortably met by an application that feels slow all day.'
    },
    {
        setup: 'Two detectors are compared, and the better one is chosen on its detection score.',
        question: 'What has the comparison left out?',
        a: 'How fast each one runs on your own hardware',
        b: 'Whether the training data was representative of production',
        c: 'How many alerts each produces, which can reverse the ranking',
        e: 'Whether either was tuned by the vendor beforehand',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Alert Budget'],
        explanation: 'When detectors are evaluated under a fixed alert budget, meaning the workload a team can ' +
            'actually absorb, no detector dominates and rankings that looked clear under unconstrained metrics can ' +
            'reverse. A detector that finds everything and pages hourly is not better, it is unusable.'
    },
    {
        question: 'Why can a detector score well and still alert badly?',
        a: 'Because its threshold has been set far too low',
        b: 'Because it was trained on synthetic rather than real data',
        c: 'Because scoring counts points while an incident is a continuous event',
        e: 'Because it cannot handle seasonality in the underlying signal',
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
        a: 'About one false alert a day, which is broadly tolerable',
        b: 'No false alerts, since the rate is negligible',
        c: 'Hundreds a day, because the rate multiplies by everything it runs on',
        e: 'False alerts only while a deploy happens to be running',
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
        b: 'None of it, because the two settings are unrelated',
        c: 'It is suggestive, and no equivalent measurement exists for software on-call',
        e: 'Only the parts about working through the night shift',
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
        a: 'There are too few of them to prevent recurrence',
        b: 'They should have been assigned owners and dates',
        c: 'They are scoped to this incident, not the class of failure',
        e: 'They should have been prioritised by their expected cost',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Action Items'],
        explanation: 'An analysis of 359 action items from 75 public incident reports found they mostly target ' +
            'performance efficiency and reliability, and mostly consider narrow scenarios tied to the incident that ' +
            'produced them. Fixing this outage is necessary. Fixing the shape of it is what stops the next one.'
    },
    {
        question: 'What most often makes a severe incident last longer?',
        a: 'The difficulty of the underlying fault that is being diagnosed',
        b: 'The number of engineers who get pulled into the response',
        c: 'Gaps in how it is detected and mitigated, not the fault',
        e: 'Waiting for approval to deploy the eventual fix',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Duration'],
        explanation: 'A study of hundreds of high-severity incidents in a large cloud service found the delays sat ' +
            'in the process: how long detection took, how root-causing proceeded, how mitigation was reached. The ' +
            'fault sets the floor on how long an incident lasts and the process usually sets the actual length.'
    },
    {
        question: 'What can tracing without code changes still tell you?',
        a: 'Nothing useful, since it cannot see the application',
        b: 'Only network throughput and the observed rate of packet loss',
        c: 'Where time goes between services, which locates many real anomalies',
        e: 'Everything an instrumented tracer sees, at a lower cost',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Instrumentation Cost'],
        explanation: 'A network-level tracing framework requiring no application changes located over seventy ' +
            'critical performance anomalies across more than twenty-six companies and cut troubleshooting from ' +
            'hours to minutes. It cannot see application-internal state, which bounds the claim, and it shows how ' +
            'much is reachable without instrumenting anything.'
    },
    {
        question: 'How much of a large codebase is typically logging code?',
        a: 'Under one percent, concentrated in the error paths',
        b: 'Around fifteen percent, spread through the code',
        c: 'A few percent, but present in most of the files',
        e: 'It varies far too much between projects to say',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Prevalence'],
        explanation: 'A study of 22 Linux kernel releases put logging code at about 3.73 percent of source lines and ' +
            'present in 72.36 percent of files. Small in volume and nearly everywhere is the usual shape, which is ' +
            'why a change to logging conventions touches far more of a codebase than its size suggests.'
    },
    {
        question: 'Which logging question has the research answered least?',
        a: 'Which line of code should carry a statement',
        b: 'How to parse and cluster logs after collection',
        c: 'Why to log, and whether the logging is good',
        e: 'Which severity level a given event deserves',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Evidence Gaps'],
        explanation: 'A mapping study organising the field as why, where, what and how well found where and what ' +
            'taking most of the attention, with why and how well comparatively unstudied. Those are the two that ' +
            'decide whether the logging earns its cost, so the gap is not a neutral one.'
    },
    {
        setup: 'A platform team wants tracing but only half the services will adopt it.',
        question: 'What does that do to the traces?',
        a: 'Nothing, each service traces itself independently',
        b: 'It halves the volume without changing their value',
        c: 'Requests break at every service that does not propagate',
        e: 'It only affects the sampling rate that is achievable',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Propagation'],
        explanation: 'Trace context has to be accepted and passed on by every component in the path, which is why ' +
            'the instrumentation requirement is repeatedly named as what slowed adoption. A partially instrumented ' +
            'path yields fragments, and fragments are worth much less than half a trace.'
    },
    {
        question: 'What makes an in-memory monitoring store affordable?',
        a: 'Keeping only the metrics that dashboards query',
        b: 'Storing aggregates and discarding the raw points',
        c: 'Encodings that shrink the data by about tenfold',
        e: 'Sharding the data across many smaller machines',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Compression'],
        explanation: 'Encoding timestamps as deltas of deltas and values by exclusive-or against the previous point ' +
            'reduced one production store around ten times, which is what put the recent window in memory. Query ' +
            'latency fell dramatically as a result, so the compression bought speed rather than costing it.'
    },
    {
        setup: 'A monitoring store admits it may drop a little data when a node fails.',
        question: 'Is that a defect?',
        a: 'Yes, monitoring data must be complete to be trusted',
        b: 'Yes, unless the dropped data can be backfilled later',
        c: 'No, it is a deliberate trade for staying available',
        e: 'No, because dropped points are interpolated on read',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Availability'],
        explanation: 'One production monitoring store accepts losing small amounts of data on the write path in ' +
            'order to stay available for reads and writes through failures, on the reasoning that operators want ' +
            'aggregate behaviour now rather than a complete record later. A billing system could not make that ' +
            'trade.'
    },
    {
        setup: 'Someone proposes cutting log retention from ninety days to fourteen.',
        question: 'What is the likely effect on debugging?',
        a: 'It removes most of the data investigations rely on',
        b: 'It has no effect at all on any investigation',
        c: 'Almost none, because logs are read soon or never',
        e: 'It depends entirely on the compliance requirement',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Retention'],
        explanation: 'A cost analysis of retention windows found that cutting ninety days to fourteen reduced storage ' +
            'cost by up to 78 percent while preserving more than 97 percent of the logs actually accessed during ' +
            'debugging. Compliance is a separate obligation and usually applies to a subset rather than to all of ' +
            'it.'
    },
    {
        setup: 'The same log message appears from five different call sites.',
        question: 'What does that usually mean?',
        a: 'The logging framework is emitting it more than once',
        b: 'The message is important enough to log repeatedly',
        c: 'The surrounding code was copied, taking the log with it',
        e: 'The log level was set too low for that message',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Duplication'],
        explanation: 'A manual study of thousands of duplicate logging statements found 83 percent of the ' +
            'problematic ones inside cloned code. The practical harm is that a message appearing from five places ' +
            'cannot tell you which path ran, which is exactly what you need it for during an incident.'
    },
    {
        question: 'What do large microservice organisations tend to build for tracing?',
        a: 'Whatever their main cloud provider offers them',
        b: 'A bespoke design that differs at every layer',
        c: 'A similar pipeline, with different trade-offs inside',
        e: 'Nothing shared, since each team owns its services',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Convergence'],
        explanation: 'An industrial survey across ten companies found large microservice systems commonly adopting a ' +
            'tracing and analysis pipeline of the same broad shape, with the differences between implementations ' +
            'reflecting trade-offs rather than maturity. There is a common design, and the interesting choices are ' +
            'inside it.'
    },
    {
        setup: 'You are asked whether a proposed latency objective is realistic.',
        question: 'What can you check before running anything?',
        a: 'Whether comparable services publish that number',
        b: 'Whether the current code path is efficient enough',
        c: 'What queueing theory allows at that utilisation',
        e: 'Whether the monitoring can measure it precisely',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Feasibility'],
        explanation: 'Queueing models bound what a system with a given service-time distribution can achieve at a ' +
            'given load, which is a cheap check against a number somebody hopes for. It gives a ceiling rather than ' +
            'a prediction, so a proposal above it is not ambitious, it is arithmetic that does not work.'
    },
    {
        setup: 'A proposal justifies an objective by citing a widely used cloud quality metric.',
        question: 'What is worth asking about the metric?',
        a: 'Whether your monitoring vendor implements it',
        b: 'Whether it is used by companies of your size',
        c: 'Whether anyone has validated that it measures anything',
        e: 'Whether it can be computed without sampling',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Metric Validity'],
        explanation: 'A systematic review found only around one in ten proposed cloud quality metrics had been ' +
            'empirically validated, out of 470 catalogued. Wide use is evidence that a metric is convenient, and it ' +
            'is not evidence that the number tracks the property it is named after.'
    },
    {
        question: 'What does a tighter tail latency objective usually cost?',
        a: 'Only the engineering time to optimise the code',
        b: 'Nothing, if the service is already fast enough',
        c: 'Utilisation or power, since the three trade off',
        e: 'Availability, which has to be relaxed to pay for it',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Trade-offs'],
        explanation: 'Measurements of servers under load show explicit trade-offs between throughput, energy and ' +
            'tail latency. Headroom and responsive power settings are what a tight tail is bought with, so an ' +
            'objective proposed without naming its funding is a cost someone else will discover.'
    },
    {
        question: 'How well can alert fatigue be defined and measured?',
        a: 'Well, with an agreed scale used across studies',
        b: 'Well enough, since override rate captures it',
        c: 'Poorly, with reviews finding no consistent definition',
        e: 'It cannot be measured, only reported by the affected',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Measurement'],
        explanation: 'A systematic review of systematic reviews found only one article giving an operational ' +
            'definition, with most studies reporting alert quantity, override rate and acceptance rate as proxies. ' +
            'The recommended measure is a sustained fall in appropriate response against a baseline, which requires ' +
            'having established one.'
    },
    {
        setup: 'A detector reports a strong score on a standard anomaly benchmark.',
        question: 'What would make that score meaningless?',
        a: 'A benchmark drawn from a different industry',
        b: 'A benchmark with too few labelled anomalies',
        c: 'A metric that rewards random scores almost as well',
        e: 'A benchmark that has been public for many years',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Evaluation'],
        explanation: 'A comparison of anomaly-detection evaluation metrics under genuine, random and oracle ' +
            'detection found several widely used ones resisting random-score inflation poorly. If randomness scores ' +
            'nearly as well as the detector, the number is about the metric rather than about the detector.'
    },
    {
        question: 'Where is alert fatigue documented as causing missed critical signals?',
        a: 'In software on-call rotations at large providers',
        b: 'In network operations centres for telecoms',
        c: 'In security operations centres and in healthcare',
        e: 'In aviation, where it was first identified',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Evidence Base'],
        explanation: 'Reviews of security operations centres document alert fatigue as a cause of overlooked threats ' +
            'and analyst burnout, and the clinical literature measures it in detail. A security operations centre is ' +
            'the closer analogue to a paging rota in alert economy, and it is still not the same setting.'
    },
    {
        setup: 'Your incident categories were agreed in a workshop and have not changed since.',
        question: 'What will they tend to miss?',
        a: 'Incidents that span more than one service',
        b: 'Incidents that recur within a short period',
        c: 'Contributing factors nobody in the room imagined',
        e: 'Incidents that were mitigated without diagnosis',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Taxonomy'],
        explanation: 'Analysis of over two thousand production incidents found ad hoc root-cause taxonomies failing ' +
            'to reflect the diversity of factors that actually contribute, which is what motivated deriving a ' +
            'hierarchy from the incidents themselves. A taxonomy made in a room encodes the imagination of that ' +
            'room.'
    },
    {
        setup: 'A configuration change brings down a service that was working minutes earlier.',
        question: 'What kind of fault is that likely to be?',
        a: 'A defect in the application code being configured',
        b: 'A hardware fault exposed by the new settings',
        c: 'A constraint violated, or the semantics misread',
        e: 'A race between the config reload and traffic',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Misconfiguration'],
        explanation: 'A study of 772 real misconfiguration issues classified their causes as constraint violation, ' +
            'resource unavailability, component integration error, and misinterpretation of configuration ' +
            'semantics. Two of the four are about the operator understanding what a setting means, not about the ' +
            'system being broken.'
    },
    {
        setup: 'Traces are kept only where a request failed, and the normal ones discarded.',
        question: 'What does that make impossible?',
        a: 'Finding the slowest span inside a failed request',
        b: 'Measuring how many requests failed in total',
        c: 'Comparing a failure against how it normally runs',
        e: 'Reconstructing the call graph between the services',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Baselines'],
        explanation: 'Retaining only anomalous traces discards the normal ones that comparison depends on, which is ' +
            'the limitation span-level approaches were built to avoid. A trace is much easier to read against a ' +
            'baseline of the same request behaving, and a store of pure anomalies has no baseline in it at all.'
    },
    {
        setup: 'You have written up every severity-one incident this year and nothing below it.',
        question: 'What does that record support?',
        a: 'A reliable ranking of your most common faults',
        b: 'An accurate estimate of total incident cost',
        c: 'Conclusions about severe incidents, and no more',
        e: 'A trend line for how reliability is changing',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Sampling Bias'],
        explanation: 'Manual labelling of only the most severe incidents produces a skewed view of fault patterns, ' +
            'and automated labelling across ten thousand incidents at one provider surfaced trends the severe-only ' +
            'sample had missed. The sample answers questions about itself and not about the system.'
    },
    {
        setup: 'A compression algorithm benchmarked on financial data underperforms on your metrics.',
        question: 'What most likely explains that?',
        a: 'Financial data is noisier than monitoring data is',
        b: 'The algorithm was tuned for a different hardware',
        c: 'Monitoring data repeats far more than those benchmarks',
        e: 'Metrics carry more precision than the benchmark data',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Data Shape'],
        explanation: 'Analysis of a large application monitoring dataset found it far more repetitive than the ' +
            'finance and meteorology benchmarks compressors are usually evaluated against, with long runs of ' +
            'unchanging values. Published ratios from those benchmarks do not transfer, which is a dataset bias ' +
            'rather than an algorithm fault.'
    },
    {
        setup: 'A paper reports a log analysis technique that works well on public datasets.',
        question: 'What has probably not been tested?',
        a: 'Whether it scales to production data volumes',
        b: 'Whether it works on more than one log format',
        c: 'Whether it holds up in an operational setting',
        e: 'Whether practitioners find its output readable',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Transfer'],
        explanation: 'A mapping study across 108 papers found few studies addressing efficient persistence of log ' +
            'data and an open gap in evaluating log-analysis techniques in a DevOps context. A technique can be ' +
            'sound on a benchmark and completely untested in the conditions where you would run it.'
    },
    {
        setup: 'You ask two engineers why they logged a particular line and get two different answers.',
        question: 'What does that reflect?',
        a: 'A gap in the onboarding for new engineers',
        b: 'A logging library with too many options',
        c: 'Case-by-case judgement rather than a shared rule',
        e: 'A convention that changed between the two of them',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Decisions'],
        explanation: 'A survey of 66 developers alongside 223 logging issues found a wide range of benefits and costs ' +
            'being weighed, balanced by ad hoc strategies rather than any stated policy. Most of those ' +
            'considerations had not appeared in the research either, so the reasoning is real and mostly unwritten.'
    },
    {
        question: 'Why not simply compress time-series data harder?',
        a: 'Because stronger compression loses precision in the float values',
        b: 'Because compressed blocks cannot be queried without decoding',
        c: 'Because the processing cost exceeds the ingest budget',
        e: 'Because the compression ratio plateaus after a certain point',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Ingest'],
        explanation: 'General-purpose algorithms would shrink time-series data effectively, and the computational ' +
            'overhead they impose cannot be absorbed at the rates these systems ingest at. That constraint produced ' +
            'a family of streaming encodings that trade some ratio for speed on the write path.'
    },
    {
        setup: 'Your telemetry costs are dominated by dashboards that recompute the same windows all day.',
        question: 'Where should you look for savings?',
        a: 'At the retention policy on the underlying store',
        b: 'At the refresh interval configured per dashboard',
        c: 'At ingestion, recomputation and storage together',
        e: 'At the number of people with dashboard access',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Query Cost'],
        explanation: 'The cost of rule queries over telemetry comes from raw ingestion, repeated computation and ' +
            'expensive storage at once, which is why work in this area targets all three stages rather than any ' +
            'single one. Optimising one stage tends to move the cost rather than remove it.'
    },
    {
        setup: 'Adding tracing raised your service latency more than the spans themselves could explain.',
        question: 'Where is the extra time going?',
        a: 'Into the sampling decision taken per request',
        b: 'Into contention for the trace buffer in memory',
        c: 'Into serialising the trace data for export',
        e: 'Into the network round trip to the collector',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Tracing Overhead'],
        explanation: 'An analysis of common tracing frameworks found serialising trace data for export to be the ' +
            'largest single contributor to overhead, ahead of recording spans. That points at exporter and batching ' +
            'configuration rather than at reducing how finely the code is instrumented.'
    },
    {
        setup: 'A benchmark run twice on the same machine gives 99th percentiles an order apart.',
        question: 'What should you do with those numbers?',
        a: 'Take the lower one, since the higher had interference',
        b: 'Average them, since neither run is authoritative',
        c: 'Treat one run as unable to establish a tail',
        e: 'Discard both and measure in production instead',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Measurement'],
        explanation: 'A study of 586 Java microbenchmarks found 38 percent with a 99th percentile more than 30 ' +
            'percent above the median even in the steady phase, and a worst case of 659 times the median. A single ' +
            'run characterises the middle of a distribution and says almost nothing about its tail.'
    },
    {
        setup: 'A quality dashboard ranks files by how much logging they contain.',
        question: 'What is that ranking actually showing?',
        a: 'Which files are most likely to be over-engineered',
        b: 'Which files have the most experienced authors',
        c: 'Where developers had concerns, which tracks defects',
        e: 'Which files were written before the logging standard',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Correlation'],
        explanation: 'Files with logging statements showed higher post-release defect densities in seven of eight ' +
            'studied releases, and log-related metrics predicted defects about as well as prior defect counts. The ' +
            'direction is not established, and the reading the authors offer is that logs mark concern.'
    },
    {
        setup: 'A log-related defect is assigned to whoever last touched the surrounding file.',
        question: 'How well does that routing work?',
        a: 'Well, since they have the most recent context',
        b: 'Well, provided the file has a single clear owner',
        c: 'Poorly, because log fixes rarely follow ownership anyway',
        e: 'Poorly, because the last author is usually unavailable',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Ownership'],
        explanation: 'A study of log-related issues found the person fixing one is often neither the author of the ' +
            'statement nor the owner of the method containing it. Logging has no clear expert in most codebases, ' +
            'which is part of why these defects wait so long before anyone picks them up.'
    },
    {
        setup: 'Your service is fast at the median and its tail is poor across every endpoint.',
        question: 'What is worth checking beyond your code?',
        a: 'The network path between client and load balancer',
        b: 'The database query plans for the slowest endpoints',
        c: 'Scheduling, interrupts and power settings on the host',
        e: 'The garbage collector configuration for the runtime',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Tail Sources'],
        explanation: 'Fine-grained measurement of servers attributes tail latency to background process ' +
            'interference, request reordering from scheduling, interrupt routing, CPU power saving and NUMA effects ' +
            'together. Systematically removing them moved one service from a millisecond-scale tail to a ' +
            'microsecond-scale one.'
    },
    {
        setup: 'Leadership treats reliability work as discretionary while outages keep recurring.',
        question: 'What does the survey evidence show about that stance?',
        a: 'It is unusual, and normally corrected after an outage',
        b: 'It is common, and downtime is unrelated to monitoring',
        c: 'It is common, and downtime tracks how well monitoring works',
        e: 'It is common only in organisations without an SRE function',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Investment'],
        explanation: 'An industrial survey found decision-makers commonly not perceiving monitoring as a key asset, ' +
            'while application downtime correlated heavily with the level of automation and responsiveness that ' +
            'monitoring enables. The stance is widespread and the correlation argues against it.'
    },
    {
        setup: 'A single-page application meets its page-load objective and users still call it slow.',
        question: 'What is the objective failing to capture?',
        a: 'Requests that fail rather than merely running late',
        b: 'Performance on lower-powered client devices and networks',
        c: 'The series of waits that follows the first load',
        e: 'Time spent waiting on scripts from third parties',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'User Experience'],
        explanation: 'Studies of interactive applications find experience is a series of waiting times rather than ' +
            'one, with perceived quality following a logarithmic relationship with interactive load time. A ' +
            'first-load objective is silent about the part of the session where people form their impression.'
    },
    {
        setup: 'Your rota caps on-call hours and engineers still report exhaustion.',
        question: 'What does the review evidence suggest?',
        a: 'The cap was probably set at the wrong level',
        b: 'Fatigue takes months to respond to a cap',
        c: 'Very little else about rotas has been tested at all',
        e: 'Exhaustion at that point is unrelated to on-call',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Evidence Gaps'],
        explanation: 'A systematic review found seventeen studies of on-call fatigue management, most about ' +
            'prescriptive hours limits, with training, education and protected rest carrying some support. Almost ' +
            'everything else teams do here is untested, so a cap that disappoints is not evidence the diagnosis was ' +
            'wrong.'
    },
    {
        setup: 'You want to argue that reducing pages will reduce burnout on your team.',
        question: 'What can you honestly cite?',
        a: 'Studies linking paging volume to engineer burnout',
        b: 'Clinical alert fatigue research, which transfers directly',
        c: 'Nothing that measures paging, only adjacent settings',
        e: 'Industry surveys of on-call satisfaction scores',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Evidence Transfer'],
        explanation: 'The software burnout literature measures workload, culture and role clarity and does not ' +
            'isolate paging volume, while the alert-fatigue findings come from clinical settings and security ' +
            'operations centres. The argument is reasonable and the honest framing is that the measurement has not ' +
            'been made here.'
    },
    {
        setup: 'A statistical correction is applied to reduce false alerts across many series.',
        question: 'What does that correction cost?',
        a: 'Nothing measurable, beyond a little compute',
        b: 'Latency, because the correction runs after detection',
        c: 'Sensitivity, so some real problems go undetected',
        e: 'Interpretability, since the threshold becomes dynamic',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Multiplicity'],
        explanation: 'Correcting for multiplicity does reduce false positive rates under continuous monitoring, and ' +
            'it does so at the cost of true-positive sensitivity. That stability against sensitivity trade-off is ' +
            'the shape of the problem rather than a tuning mistake to be engineered away.'
    },
    {
        setup: 'Your alerting is comprehensive and customers still report outages before you see them.',
        question: 'How unusual is that situation?',
        a: 'Very, it suggests the alerting is misconfigured',
        b: 'Unusual for mature teams, common for young ones',
        c: 'Common enough to be the reported industrial norm',
        e: 'Common only where the monitoring is outsourced',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Detection'],
        explanation: 'A survey across more than seventy organisations found incidents commonly discovered by clients ' +
            'rather than by the owners of the application. It is reported practice rather than a measured detection ' +
            'rate, and it is a useful check on the assumption that your alerting is what finds problems.'
    },
    {
        setup: 'You are choosing where to spend engineering effort on incident tooling.',
        question: 'What does the study evidence point at?',
        a: 'Faster alerting, since detection dominates duration',
        b: 'Better dashboards, since diagnosis is visual',
        c: 'The process gaps that prolong severe incidents',
        e: 'Automated rollback, since most causes are deploys',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Duration'],
        explanation: 'A study of hundreds of high-severity incidents in a large cloud service found the delays ' +
            'sitting in the process rather than in the fault: how detection happened, how root-causing proceeded, ' +
            'how mitigation was reached. The fault sets a floor and the process usually sets the actual duration.'
    },
    {
        setup: 'An automated tool proposes root cause categories and is right about three times in four.',
        question: 'What should you not do with it?',
        a: 'Use it to route the incident to a team',
        b: 'Use it to suggest which logs to read first',
        c: 'Close the incident on its category alone',
        e: 'Track how often its suggestion was accepted',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Automation'],
        explanation: 'Automated root cause analysis over a year of production incidents reached about 0.77 accuracy ' +
            'against the recorded category, which is a useful triage signal. The recorded category is itself a ' +
            'simplification, and a single label is known to be inadequate for what actually produced an incident.'
    },
    {
        setup: 'A team documents its logging policy and audits the code against it a year later.',
        question: 'What does the evidence suggest they will find?',
        a: 'Close compliance, since the policy was written down',
        b: 'Compliance in new code and drift in old code',
        c: 'Gaps where people believe they instrumented and did not',
        e: 'Over-logging, since policies encourage caution',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Intent'],
        explanation: 'An industrial study combining interviews with source analysis found major gaps between stated ' +
            'logging intentions and what the code contained, including snippets with no logging that the same ' +
            'developers believed they had instrumented. Policy shapes intent, and intent is not what ships.'
    },
    {
        setup: 'You are estimating how long a logging migration will take.',
        question: 'What drives the size of that job?',
        a: 'The proportion of source lines that are logging',
        b: 'The number of distinct logging libraries in use',
        c: 'The share of files containing any logging at all',
        e: 'The volume of logs the services currently emit',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Reach'],
        explanation: 'In one large system logging was about 3.73 percent of source lines and present in 72.36 percent ' +
            'of files. The work scales with how many files you have to open and re-review, not with the number of ' +
            'lines being changed, which is why these migrations run longer than the diff suggests.'
    },
    {
        setup: 'Observability improvements keep being proposed and nobody is accountable for them.',
        question: 'What does the interview evidence recommend?',
        a: 'Rotating the responsibility between service teams',
        b: 'Making the platform team the single owner',
        c: 'Defining strategy, roles and responsibilities explicitly',
        e: 'Tying observability work to incident review outcomes',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Ownership'],
        explanation: 'Interviews with 28 practitioners surfaced a strong need for an organisational concept, meaning ' +
            'strategy, roles and responsibilities, alongside the technical challenges. Without one, improvements ' +
            'are proposed by whoever was last on call and owned by nobody the following week.'
    },
    {
        setup: 'A team turns tracing on for a subset of endpoints to limit the cost.',
        question: 'What should they measure to know the cost?',
        a: 'The size of the trace data in the backend store',
        b: 'The count of spans emitted per request path',
        c: 'Throughput and latency, which both move measurably',
        e: 'The CPU used by the tracing agent process',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Tracing Overhead'],
        explanation: 'Reported overheads for common tracing frameworks span roughly 19 to 80 percent of throughput ' +
            'and up to about 175 percent of latency, depending on application and environment. Storage is the ' +
            'visible cost and the runtime cost is the one that shows up in your objectives.'
    },
    {
        setup: 'Your compression is configured once and applied to every metric stream identically.',
        question: 'What is the likely consequence?',
        a: 'Consistent ratios that are easy to plan capacity around',
        b: 'Higher CPU usage than a per-stream configuration',
        c: 'Ratios well short of what per-block selection reaches',
        e: 'Slower queries, because decoding is uniform',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Adaptive Encoding'],
        explanation: 'A heuristic choosing the compressor per block from that block\'s statistical profile came ' +
            'within about two percent of optimal and improved on the best single algorithm by over 13 percent at ' +
            'negligible overhead. The unevenness in monitoring data is exactly what one fixed choice cannot use.'
    },
    {
        setup: 'Finance asks why log retention costs so much and what would break if it were cut.',
        question: 'What can you say from the evidence?',
        a: 'That any reduction risks losing incident evidence',
        b: 'That retention cost scales with the number of services',
        c: 'That most stored logs are never read at all',
        e: 'That compliance sets the floor and there is no room',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Retention'],
        explanation: 'A cost analysis of retention windows found cutting ninety days to fourteen reducing storage ' +
            'cost by up to 78 percent while preserving more than 97 percent of the logs actually accessed during ' +
            'debugging. Most of what is retained is paid for and never opened.'
    },
    {
        setup: 'A team wants a single number for how well instrumented a service is.',
        question: 'What does the defect research offer as a proxy?',
        a: 'The ratio of log lines to lines of code',
        b: 'The number of distinct metrics exported',
        c: 'Log-related metrics, which track defects surprisingly well',
        e: 'The share of endpoints covered by a trace',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Prediction'],
        explanation: 'Log-related product and process metrics correlated with post-release defects about as strongly ' +
            'as pre-release defect counts, adding up to 40 percent explanatory power to a defect model. It is a ' +
            'proxy for where attention went, which is a different thing from a quality score.'
    },
    {
        setup: 'You want to reduce the time log defects sit undetected in your codebase.',
        question: 'What does the evidence suggest is the constraint?',
        a: 'The time it takes to fix them once reported',
        b: 'The number of engineers who understand logging',
        c: 'That nobody reads logs while nothing is wrong',
        e: 'The absence of tests covering log output',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Log Defects'],
        explanation: 'A study of log-related issues found a median of about 320 days from a defective statement ' +
            'appearing to being reported, then five days to a fix. The repair is fast and the detection is not, ' +
            'which points at review and automated checks rather than at capacity to fix.'
    },
    {
        setup: 'Your sampler runs a cheap anomaly pass over everything before deciding what to keep.',
        question: 'What does that ordering buy?',
        a: 'Lower agent overhead than sampling at the head',
        b: 'A guaranteed sampling rate under any load',
        c: 'Far more of the diagnostically valuable data kept',
        e: 'Traces that are complete rather than fragmentary',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Sampling Order'],
        explanation: 'A framework that runs lightweight anomaly detection and root cause analysis over the full ' +
            'stream before sampling captured 71 percent of critical traces and 96 percent of relevant logs at a 2.5 ' +
            'percent rate, against far lower figures for sample-first methods. The rate did not change, the order ' +
            'did.'
    },
    {
        setup: 'A regulator asks how you assure the quality of service you promise.',
        question: 'What does the research base offer you?',
        a: 'Mature industrial frameworks with proven metrics',
        b: 'Standardised metrics agreed across cloud providers',
        c: 'Mostly academic work, with concrete metrics scarce',
        e: 'Vendor certifications that cover the common cases',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Evidence Base'],
        explanation: 'A systematic mapping of 328 studies found approaches to managing service level agreements ' +
            'applied mostly in academic or controlled settings, with a scarcity of concrete metrics for ' +
            'quantitative assessment. The apparatus looks more settled from outside than it is.'
    },
    {
        setup: 'A business case for reliability work is rejected as not commercially material.',
        question: 'What does the survey evidence say about that judgement?',
        a: 'It is usually correct below a certain revenue scale',
        b: 'It reflects a real absence of measurable benefit',
        c: 'It is common, and downtime tracks monitoring maturity',
        e: 'It is rare once an organisation has had an outage',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Investment'],
        explanation: 'An industrial survey found decision-makers commonly not perceiving monitoring as a key asset, ' +
            'while downtime correlated heavily with the level of automation and responsiveness monitoring enables. ' +
            'The judgement is widespread and the correlation in the same study argues against it.'
    },
    {
        setup: 'You are handed a tail latency figure with no description of how it was produced.',
        question: 'How much weight should it carry?',
        a: 'Full weight, since tail figures are hard to fake',
        b: 'Partial, pending confirmation of the workload',
        c: 'Little, because measurement faults here are common',
        e: 'None, since tails cannot be measured outside production',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Measurement'],
        explanation: 'Work on rigorous tail measurement identifies poor load-tester design, statistically inaccurate ' +
            'aggregation and improper attribution as recurring faults that produce misleading conclusions. Without ' +
            'the method, the number carries about as much information as the claim that it is fast.'
    },
    {
        setup: 'Your quarterly report claims alert fatigue has improved because override rate fell.',
        question: 'What is weak about that claim?',
        a: 'Override rate is affected by the number of alerts',
        b: 'A quarter is too short a window to see the effect',
        c: 'Override rate is a proxy, not an agreed measure',
        e: 'The rate excludes alerts that were never delivered',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Measurement'],
        explanation: 'A systematic review of systematic reviews found alert fatigue poorly operationalised, with ' +
            'most studies reporting quantity, override rate and acceptance rate rather than a defined measure. The ' +
            'recommended one is a sustained fall in appropriate response against a baseline you established first.'
    },
    {
        setup: 'You propose protected rest during long on-call rotations.',
        question: 'How well supported is that intervention?',
        a: 'Unsupported, since it has not been studied',
        b: 'Contradicted, because it fragments the response',
        c: 'Among the few with any supporting evidence',
        e: 'Well supported, with several trials behind it',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Interventions'],
        explanation: 'A systematic review of on-call fatigue management found little research beyond prescriptive ' +
            'hours limits, with training, education and call management such as protected naps carrying some ' +
            'supporting evidence. It is one of the better-supported options in a thin field.'
    },
    {
        setup: 'A trial ranks two detectors by score and ignores how many alerts each raised.',
        question: 'What might that ranking be hiding?',
        a: 'That one detector is far slower to run than the other',
        b: 'That the scores were computed on different windows',
        c: 'That the ranking flips once workload is constrained',
        e: 'That one detector needs labelled training data',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Alert Budget'],
        explanation: 'Evaluating detectors under matched alert budgets found no detector dominating and rankings ' +
            'reversing once the alert workload a team can absorb was enforced. Some methods reached near-zero ' +
            'misses while producing more than ten times the intended alert load.'
    },
    {
        setup: 'A reliability programme delivers thorough reviews and reliability does not improve.',
        question: 'Where should you look for the gap?',
        a: 'At the depth of the reviews being written',
        b: 'At whether the right incidents are being reviewed',
        c: 'Between the lessons and the changes they imply',
        e: 'At whether the reviewers have enough seniority',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Follow-through'],
        explanation: 'Research into how teams learn from failure found that turning what was learned into a ' +
            'reliability improvement is not straightforward, and that established postmortem processes do not by ' +
            'themselves achieve it. The writing improves long before the system does.'
    },
    {
        setup: 'You are deciding which incident-response step to fund tooling for.',
        question: 'Which step do practitioners find most costly by hand?',
        a: 'Deciding whether the incident warrants a page',
        b: 'Communicating status to stakeholders during it',
        c: 'Working out the cause from logs and traces',
        e: 'Writing the review afterwards in enough detail',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Automation'],
        explanation: 'Manual investigation across logs and traces is repeatedly described as laborious and ' +
            'error-prone for on-call engineers, and it is the stated motivation behind the body of work on ' +
            'automated root cause analysis. It is where the most human time goes for the least reliable result.'
    },
    {
        setup: 'Your fault-pattern statistics come only from the incidents that got a written review.',
        question: 'What kind of error does that introduce?',
        a: 'Random noise that averages out over enough incidents',
        b: 'An undercount that is proportional across categories',
        c: 'A skew toward the patterns severe incidents show',
        e: 'A lag, because reviews are written weeks afterwards',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Sampling Bias'],
        explanation: 'Labelling only the most severe incidents gives a skewed picture of fault patterns, and ' +
            'automated labelling across ten thousand incidents at one provider revealed trends the severe-only ' +
            'sample had missed. The bias is directional rather than a uniform undercount.'
    },
    {
        setup: 'Your incident tooling parses log text to decide which runbook to open.',
        question: 'What will eventually break it?',
        a: 'Log volume growing beyond what the parser handles',
        b: 'Services adopting different logging libraries',
        c: 'Somebody rewording a line without telling anyone',
        e: 'Log levels being reconfigured for an environment',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Stability'],
        explanation: 'Log statements are edited without consulting whoever consumes them, and a fifth to nearly half ' +
            'change during their lifetime. Anything routing on the prose is coupled to a string its author does not ' +
            'regard as an interface, which is why research recommends depending on stable identifiers instead.'
    },
    {
        setup: 'A machine learning model suggests where your service is missing logging.',
        question: 'What does its accuracy rest on?',
        a: 'The quality of the logging already in the service',
        b: 'The size of the training corpus it was built from',
        c: 'Regularities in placement that nobody wrote down',
        e: 'The consistency of the logging library being used',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Conventions'],
        explanation: 'Models trained on two large industrial systems predicted where a logging statement belongs ' +
            'with up to 90 percent F-score, despite developers reporting no shared guideline. The model has learned ' +
            'a tacit convention, which is a statement about consistency rather than about correctness.'
    },
    {
        setup: 'Half your services propagate trace context and half do not.',
        question: 'What do you actually have?',
        a: 'Traces covering half of your request volume',
        b: 'Complete traces for the instrumented services only',
        c: 'Fragments, since a path breaks at the first gap',
        e: 'Traces missing only the uninstrumented spans',
        mmr: 200,
        tags: ['Instrumentation & Signal Design', 'Propagation'],
        explanation: 'Trace context must be accepted and passed on by every component in the path, which is why the ' +
            'instrumentation requirement is repeatedly named as what slowed adoption. Partial adoption yields ' +
            'fragments rather than a proportional share of whole traces.'
    },
    {
        setup: 'A monitoring store is designed to stay writable during a partial outage.',
        question: 'What is it likely trading for that?',
        a: 'Query performance for as long as the outage continues',
        b: 'The ability to alert on the affected series',
        c: 'A small amount of data on the write path',
        e: 'Consistency between the replicas after recovery completes',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Availability'],
        explanation: 'One production monitoring store deliberately accepts dropping small amounts of data on writes ' +
            'in order to remain available for reads and writes through failures, on the reasoning that operators ' +
            'need aggregate behaviour during the incident rather than a complete record afterwards.'
    },
    {
        setup: 'Your compression ratio is good on average and poor on certain metric streams.',
        question: 'What does that pattern suggest trying?',
        a: 'Excluding the poorly compressing streams from storage',
        b: 'Increasing the block size for those streams',
        c: 'Choosing the compressor per block of data',
        e: 'Normalising the values before they are encoded',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Adaptive Encoding'],
        explanation: 'A lightweight heuristic selecting a compressor per block from that block\'s statistical profile ' +
            'came within about two percent of optimal and beat the best single algorithm by over 13 percent at ' +
            'negligible overhead. Uneven data is exactly what one fixed choice cannot exploit.'
    },
    {
        setup: 'A platform team proposes collecting logs only from components that look unhealthy.',
        question: 'What is the measured effect of that approach?',
        a: 'Modest savings, with diagnosis noticeably harder',
        b: 'Large savings, with diagnosis noticeably harder',
        c: 'Large savings, with diagnosis quality maintained',
        e: 'Savings that vary too much to plan around',
        mmr: 200,
        tags: ['Cardinality & Cost', 'Selective Collection'],
        explanation: 'A system collecting selectively by health, location and granularity cut log volume by as much ' +
            'as 95 percent while maintaining data quality for downstream diagnosis, particularly post-hoc tasks. ' +
            'Collecting everything is the expensive default and not the safe one it appears to be.'
    },
    {
        setup: 'A clone detector finds nothing and the same log message still appears five times.',
        question: 'What likely explains the repetition?',
        a: 'The message is emitted from a shared helper function',
        b: 'The logging framework is retrying and re-emitting it',
        c: 'The duplication sits in clones too small to detect',
        e: 'The five copies were written independently by chance',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Duplication'],
        explanation: 'A manual study of thousands of duplicate logging statements found 83 percent of problematic ' +
            'instances inside cloned code and 17 percent inside micro-clones that automated detection misses. A ' +
            'clean clone report is compatible with logs that cannot tell you which path ran.'
    },
    {
        setup: 'You must cut trace storage by 80 percent and keep the ability to diagnose failures.',
        question: 'What has been shown to achieve that?',
        a: 'Sampling whole traces at a fifth of the current rate',
        b: 'Retaining only traces that contain an error',
        c: 'Sampling spans while keeping the trace structure',
        e: 'Reducing the retention window by the same factor',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Span Sampling'],
        explanation: 'Span-level sampling that preserves trace structure cut stored volume by about 81 percent while ' +
            'retaining around 98 percent of faulty spans, and improved downstream root cause analysis by an average ' +
            'of 8.3 percent. The unit of the decision moved, not the rate.'
    },
    {
        setup: 'You want to keep every request represented without paying to store every trace.',
        question: 'What makes that possible?',
        a: 'Storing traces at reduced precision for older data',
        b: 'Keeping one exemplar trace for each endpoint',
        c: 'Storing the shared patterns once and the differences separately',
        e: 'Compressing traces more aggressively at the collector',
        mmr: 200,
        tags: ['Debuggability & Unknown Unknowns', 'Trace Volume'],
        explanation: 'Parsing traces into common patterns and variable parameters, then aggregating the patterns and ' +
            'filtering the parameters, captured all requests while reducing trace storage to about 2.7 percent and ' +
            'network overhead to about 4.2 percent. The keep-or-discard framing is what made the trade look forced.'
    },
    {
        setup: 'You are comparing two published cloud performance results to pick a platform.',
        question: 'What is the most likely obstacle?',
        a: 'The results are from different years of hardware',
        b: 'The workloads were drawn from different domains',
        c: 'Neither reports conditions well enough to compare',
        e: 'The vendors funded the studies that favour them',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Reproducibility'],
        explanation: 'A systematic review of cloud performance work across six years of top venues found few ' +
            'following established principles for reproducible measurement. The numbers are usually honest, and ' +
            'what is missing is enough about the conditions to know whether two of them describe the same thing.'
    },
    {
        setup: 'A service under moderate load has a tail far worse than its median suggests.',
        question: 'What is the mechanism most likely at work?',
        a: 'A dependency timing out on a fraction of calls',
        b: 'Garbage collection pauses in the runtime',
        c: 'Requests queueing behind occasional slow ones',
        e: 'Uneven distribution of requests across instances',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Queueing'],
        explanation: 'Under high service-time disparity, queueing magnifies rare hiccups dramatically and produces a ' +
            'bad tail even at modest load, because most of the tail is ordinary work that waited. The rare slow ' +
            'request is the trigger and the queue is what turns it into a percentile.'
    },
    {
        setup: 'A team asks for both a tighter tail objective and a lower energy budget.',
        question: 'What should you tell them?',
        a: 'Both are reachable with newer hardware',
        b: 'Energy and latency are largely independent',
        c: 'The two pull against each other and against throughput',
        e: 'Energy budgets do not apply to latency-critical work',
        mmr: 200,
        tags: ['SLOs & Error Budgets', 'Trade-offs'],
        explanation: 'Server measurements demonstrate explicit trade-offs between throughput, energy and tail ' +
            'latency. Keeping cores responsive is part of how a tight tail is bought, so a tighter tail and a lower ' +
            'power budget are two requests that have to be reconciled rather than granted.'
    },
    {
        setup: 'You need evidence that alert volume degrades human response, for a design review.',
        question: 'Which setting has the closest documented case?',
        a: 'Software teams operating large cloud services',
        b: 'Manufacturing control rooms with alarm panels',
        c: 'Security operations centres handling alert streams',
        e: 'Aviation cockpits with prioritised warnings',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Evidence Base'],
        explanation: 'Alert fatigue is documented in security operations centres as a cause of overlooked critical ' +
            'threats and analyst burnout, with a literature on mitigating it through automation and triage. It is ' +
            'the closest analogue in alert economy to a paging rota, and it is still not the same setting.'
    },
    {
        setup: 'A detector reaches a high score and produces alerts your responders call unusable.',
        question: 'What is the most likely mismatch?',
        a: 'The detector was tuned on a different workload',
        b: 'The responders lack context on what it detects',
        c: 'It scores per point while an incident is an event',
        e: 'The alerts arrive too long after the onset',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Event Level'],
        explanation: 'Point-level performance does not imply event-level detection: a detector can score well per ' +
            'timestamp while fragmenting one incident into many alerts or missing its start. Threshold choice and ' +
            'minimum-duration filtering change that substantially without touching the model at all.'
    },
    {
        setup: 'Your static thresholds are producing more noise than signal.',
        question: 'What has been reported to restore trust?',
        a: 'A machine-learning detector trained on past incidents',
        b: 'Tightening the thresholds and reviewing them monthly',
        c: 'Simple interpretable rules against a seasonal baseline',
        e: 'Routing alerts through a triage rota before paging',
        mmr: 200,
        tags: ['Alerting & On-Call Load', 'Interpretability'],
        explanation: 'One production support team reported static thresholds causing overwhelming fatigue and ' +
            'machine-learning pilots proving uninterpretable, with operator trust restored by simple rules ' +
            'co-designed with the team, focused on sustained deviations from a seasonal baseline.'
    },
    {
        setup: 'An engineer says they would have caught the fault sooner if they had known the limits.',
        question: 'How common is that gap in knowledge?',
        a: 'Rare, since limits are usually documented at design time',
        b: 'Rare among engineers who own the service directly',
        c: 'Common, because limits tend to be learned by exceeding them',
        e: 'Common only in systems assembled from many services',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Scaling Limits'],
        explanation: 'A qualitative study of thirty incidents found engineers frequently not understanding the ' +
            'scaling limits of the systems they support until those limits were exceeded, with failures cascading ' +
            'from there. It is the normal condition rather than a sign of an unprepared team.'
    },
    {
        setup: 'Your organisation relies on individuals remembering the lessons of past incidents.',
        question: 'What does the research say that costs you?',
        a: 'Slower onboarding for engineers joining the team',
        b: 'Inconsistency in how incidents are categorised',
        c: 'Recurring failures, especially as people move on',
        e: 'Loss of the timeline detail needed for audits',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Learning'],
        explanation: 'Interviews at high-reliability organisations found failure learning informal and ad hoc, with ' +
            'recurring failures persisting where no structured process existed, and knowledge loss from turnover ' +
            'named among the causes. Memory is a real mechanism and it leaves with the person.'
    },
    {
        setup: 'A team justifies its monitoring approach by saying it has worked for years.',
        question: 'What is the honest weight of that evidence?',
        a: 'Strong, since years of operation is a long trial',
        b: 'Strong if the system has changed substantially in that time',
        c: 'Real for that system, and weak for a different one',
        e: 'Weak, since success is more memorable than failure',
        mmr: 200,
        tags: ['Incident Response & Debugging', 'Belief Formation'],
        explanation: 'Checking ten widely held developer beliefs across more than 300,000 changes found most ' +
            'supported only sporadically, with effects appearing in one project and disappearing in the next. ' +
            'Experience is genuine evidence about where it was formed, which is the part that does not transfer.'
    }
];
exports.default = serviceOwnerQuestions;
