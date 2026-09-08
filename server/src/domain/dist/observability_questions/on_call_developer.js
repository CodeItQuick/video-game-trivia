"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const onCallDeveloperQuestions = [
    {
        question: 'What is the difference between monitoring and observability?',
        a: 'They are the same thing',
        b: 'Observability is monitoring with dashboards',
        c: 'Monitoring watches known failure modes, observability asks new questions of the data',
        e: 'Monitoring is for infrastructure, observability for applications',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Concepts'],
        explanation: 'Monitoring answers questions you thought of in advance, which is why it is built as alerts on ' +
            'known signals. Observability is the property that lets you answer a question nobody anticipated, without ' +
            'shipping new code to find out. Dashboards serve both and are neither.'
    },
    {
        setup: 'A log line reads "Error processing request".',
        question: 'What is missing?',
        a: 'A severity level',
        b: 'A timestamp',
        c: 'Which request, which error, and the context to find it again',
        e: 'The service name',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Logging'],
        explanation: 'The line tells you something failed and gives you nothing to act on: no identifier to correlate ' +
            'with, no error detail, no user or resource. Timestamps and levels are usually added by the framework. A ' +
            'log you cannot join to anything else is a log you will read once and abandon.'
    },
    {
        question: 'Why prefer structured logs over free-form strings?',
        a: 'They are smaller',
        b: 'They are easier to read on a terminal',
        c: 'Fields can be queried and aggregated without parsing prose',
        e: 'They cannot contain secrets',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Structured Logging'],
        explanation: 'A field is something you can filter, group and chart; a sentence is something you regex until ' +
            'someone rewords it. Structured lines are usually larger and less pleasant to read raw, which is the ' +
            'trade. Nothing about the format stops you logging a password.'
    },
    {
        setup: 'A dashboard shows average response time of 200 ms and users complain of slowness.',
        question: 'What are you not seeing?',
        a: 'The error rate',
        b: 'The request count',
        c: 'The tail: a small fraction of very slow requests hidden by the mean',
        e: 'The server\'s clock skew',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Percentiles'],
        explanation: 'An average is dominated by the common case and says nothing about the worst one, so a 5% tail at ' +
            'ten seconds barely moves it. Percentiles — p95, p99 — are what expose the experience people actually ' +
            'complain about. Error rate matters too, but it is a different signal.'
    },
    {
        question: 'What is a trace?',
        a: 'A stack trace from an exception',
        b: 'A log file for one service',
        c: 'The record of one request as it moves through the services that handled it',
        e: 'A sampled CPU profile',
        mmr: 100,
        tags: ['Debuggability & Unknown Unknowns', 'Tracing'],
        explanation: 'A trace follows a single request end to end, made of spans that each record one unit of work ' +
            'with its timing and parent. That is what turns "the API is slow" into "the API waits 900 ms on the ' +
            'pricing service". A stack trace is a snapshot inside one process at one moment.'
    },
    {
        setup: 'Your service logs at DEBUG in production and the bill triples.',
        question: 'What is the right response?',
        a: 'Buy more storage',
        b: 'Turn off logging',
        c: 'Log at INFO by default, with a way to raise the level when investigating',
        e: 'Sample every log line at 1%',
        mmr: 100,
        tags: ['Cardinality & Cost', 'Log Levels'],
        explanation: 'DEBUG exists for when you are looking, and leaving it on all the time pays for volume you never ' +
            'read. A runtime level switch, ideally scoped to one service or one request, keeps the detail available ' +
            'without the standing cost. Blanket sampling loses the rare lines that matter most.'
    },
    {
        question: 'What does a counter metric measure?',
        a: 'A value that goes up and down',
        b: 'The distribution of a value',
        c: 'A cumulative total that only increases, or resets to zero',
        e: 'The current number of active items',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Metrics'],
        explanation: 'A counter only climbs, so what you read off it is a rate: requests per second is the derivative ' +
            'of a request counter. A value that goes both ways is a gauge, and a distribution is a histogram. Using a ' +
            'gauge where you needed a counter loses every event between two scrapes.'
    },
    {
        setup: 'An alert fires every night at 02:00 and is always ignored.',
        question: 'What should happen to it?',
        a: 'Route it to a different team',
        b: 'Lower its severity',
        c: 'Fix the cause or delete the alert, because an ignored alert trains people to ignore alerts',
        e: 'Snooze it nightly',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Alert Fatigue'],
        explanation: 'An alert nobody acts on has negative value: it consumes attention and teaches the on-call to ' +
            'dismiss the page reflexively, including the one that mattered. Either the condition is worth waking ' +
            'someone for and should be fixed, or it is not and should stop paging. Moving or muting it keeps the ' +
            'noise.'
    },
    {
        question: 'What is a correlation id for?',
        a: 'Identifying the user',
        b: 'Deduplicating log lines',
        c: 'Joining every log, metric and span belonging to one request across services',
        e: 'Ordering requests by arrival',
        mmr: 100,
        tags: ['Instrumentation & Signal Design', 'Correlation'],
        explanation: 'One identifier, generated at the edge and propagated onward, is what lets you pull the whole ' +
            'story of a single failing request out of several services\' logs. Without it you are matching on ' +
            'timestamps and hoping. It identifies the request, not the person making it.'
    },
    {
        setup: 'A health check endpoint returns 200 whenever the process is running.',
        question: 'What can it not tell you?',
        a: 'Whether the process started',
        b: 'Whether the port is open',
        c: 'Whether the service can actually do its job',
        e: 'Whether the deploy finished',
        mmr: 100,
        tags: ['Alerting & On-Call Load', 'Health Checks'],
        explanation: 'A liveness check that only proves the process is alive will happily report healthy while every ' +
            'database call fails, so the load balancer keeps sending traffic into a black hole. A readiness check ' +
            'exercises the dependencies the service needs. Both are useful, and confusing them is a common outage ' +
            'extender.'
    }
];
exports.default = onCallDeveloperQuestions;
