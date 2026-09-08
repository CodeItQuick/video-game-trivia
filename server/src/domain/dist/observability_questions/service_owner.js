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
    }
];
exports.default = serviceOwnerQuestions;
