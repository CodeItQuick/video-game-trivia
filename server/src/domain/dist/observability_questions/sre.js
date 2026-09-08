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
            'they cover almost every user-visible failure of a request-serving system. The USE method — utilisation, ' +
            'saturation, errors — is the resource-oriented counterpart, and RED is the request-oriented one.'
    },
    {
        setup: 'Latency looks fine at p50 and terrible at p99, and the service fans out to ten backends per request.',
        question: 'What explains it?',
        a: 'The p99 measurement is unreliable',
        b: 'One backend is down',
        c: 'Tail amplification: the request waits on the slowest of ten, so rare slowness becomes common',
        e: 'Clock skew between backends',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Tail Latency'],
        explanation: 'If each backend is slow 1% of the time, a request touching ten of them is slow about 10% of the ' +
            'time, so the tail of the whole is far worse than the tail of any part. Hedged requests, or reducing the ' +
            'fan-out, attack it directly. Adding capacity to a healthy backend does not.'
    },
    {
        question: 'What does burn-rate alerting improve on a simple SLO threshold?',
        a: 'It removes the need for an error budget',
        b: 'It alerts sooner on every failure',
        c: 'It pages fast for a budget being consumed quickly and slowly for a gradual leak',
        e: 'It is easier to configure',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'Burn Rate'],
        explanation: 'Alerting on the rate of budget consumption over multiple windows separates "we will be out in ' +
            'an hour" from "we will be out in three weeks", so the first pages and the second files a ticket. A ' +
            'single threshold either fires too late on a catastrophe or too often on a slow drift.'
    },
    {
        setup: 'A postmortem names an engineer who ran the wrong command.',
        question: 'What is the problem with that finding?',
        a: 'It should be kept confidential',
        b: 'It is not the root cause because there is always one deeper',
        c: 'It stops the analysis at a person, when the useful question is why the system allowed it',
        e: 'It should be in the timeline, not the findings',
        mmr: 300,
        tags: ['Incident Response & Debugging', 'Blameless Review'],
        explanation: 'Blameless practice is not politeness, it is a search strategy: naming the person ends the ' +
            'investigation, while asking why the command was available, unconfirmed and irreversible produces changes ' +
            'that hold when the next person is tired. It also determines whether anyone reports the next one ' +
            'honestly.'
    },
    {
        question: 'What is exemplar support in a metrics system for?',
        a: 'Showing example dashboards',
        b: 'Sampling metrics to reduce cost',
        c: 'Attaching a trace id to a metric bucket, so a spike leads to a specific request',
        e: 'Generating synthetic traffic',
        mmr: 300,
        tags: ['Debuggability & Unknown Unknowns', 'Exemplars'],
        explanation: 'A latency histogram tells you the p99 got worse and nothing about which requests; an exemplar ' +
            'carries a trace id from a bucket so one click moves from the aggregate to a concrete slow request. It is ' +
            'the join between the two pillars that is otherwise done by guessing at timestamps.'
    },
    {
        setup: 'Log volume grows faster than traffic after a new release.',
        question: 'What is the likely cause worth checking first?',
        a: 'The log format changed',
        b: 'Retention was extended',
        c: 'A logged error on a path that is now retried, so one failure produces many lines',
        e: 'The clock changed',
        mmr: 300,
        tags: ['Cardinality & Cost', 'Log Volume'],
        explanation: 'Volume growing superlinearly with traffic usually means an amplifier: a retry loop logging every ' +
            'attempt, or an error logged at several layers as it propagates. It is also a signal worth alerting on, ' +
            'because the same amplification is often the thing hurting the dependency.'
    },
    {
        question: 'Why is "availability" a poor SLI on its own for a modern service?',
        a: 'It cannot be measured',
        b: 'It changes too slowly',
        c: 'A service can answer every request and still be useless if it is slow or wrong',
        e: 'It only applies to hardware',
        mmr: 300,
        tags: ['SLOs & Error Budgets', 'SLI Choice'],
        explanation: 'Up-or-down was a reasonable summary when failure meant a machine off, and it hides brownouts, ' +
            'timeouts and wrong answers, which is how services actually fail now. Defining availability as the ' +
            'proportion of requests served correctly and within a latency bound folds the useful parts back in.'
    },
    {
        setup: 'An outage was detected by a customer twenty minutes before any alert fired.',
        question: 'What is the most useful action item?',
        a: 'Apologise to the customer',
        b: 'Add more dashboards',
        c: 'Find which signal moved first and turn it into an alert',
        e: 'Reduce the alert threshold across the board',
        mmr: 300,
        tags: ['Alerting & On-Call Load', 'Detection'],
        explanation: 'Time to detect is a measurable property you can improve, and the data to improve it is already ' +
            'in the incident: something moved before the customer noticed. Lowering every threshold buys detection ' +
            'with noise, which costs you the next detection. Dashboards do not page.'
    },
    {
        question: 'What is the argument for structured events over metrics plus logs?',
        a: 'Events are cheaper to store',
        b: 'Metrics cannot be aggregated',
        c: 'One wide event per request preserves the correlations that pre-aggregation destroys',
        e: 'Events replace tracing entirely',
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
            'sometimes tell you the effect preceded the cause. Causal ordering comes from propagated context — parent ' +
            'and child spans — and durations should come from a monotonic clock that no NTP correction can move ' +
            'backwards.'
    }
];
exports.default = sreQuestions;
