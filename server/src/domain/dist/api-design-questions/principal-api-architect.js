"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalApiArchitectQuestions = [
    {
        setup: 'A partner integration has depended on an undocumented field for two years.',
        question: 'What is the honest position?',
        a: 'It was undocumented, so it can be removed',
        b: 'It must be supported forever',
        c: 'Observed use is the real contract, so removal needs the same care as a documented break',
        e: 'Document it and freeze it',
        mmr: 400,
        tags: ['Contracts, Limits & Evolution', 'Versioning'],
        explanation: 'Hyrum\'s law: with enough users, every observable behaviour is depended on by someone, whatever ' +
            'the spec says. That does not make the field permanent — it makes removal a migration with notice and ' +
            'measurement rather than a free deletion. Declaring it undocumented is true and does not stop the ' +
            'integration breaking.'
    },
    {
        question: 'What is the strongest reason to make a public API smaller than the domain behind it?',
        a: 'Smaller responses are faster',
        b: 'Fewer endpoints are easier to document',
        c: 'Everything exposed becomes a constraint on future change',
        e: 'It reduces the attack surface only',
        mmr: 400,
        tags: ['REST Design & Usability', 'Architecture'],
        explanation: 'Each exposed field, code and ordering is a promise, and promises are the thing that stops you ' +
            'restructuring later. A narrow surface is an option you retain rather than a feature you withheld. Payload ' +
            'size, documentation effort and attack surface are real but secondary.'
    },
    {
        setup: 'A downstream dependency starts responding in ten seconds instead of fifty milliseconds.',
        question: 'What protects your own service?',
        a: 'Retrying more aggressively',
        b: 'Raising your timeout to match',
        c: 'A timeout well under your own budget, plus a circuit breaker and a fallback',
        e: 'Queueing the requests',
        mmr: 400,
        tags: ['Contracts, Limits & Evolution', 'Reliability'],
        explanation: 'Without a timeout inside your latency budget, their slowness consumes your threads and your ' +
            'outage becomes theirs. The breaker stops you spending capacity on calls that are failing, and the ' +
            'fallback decides what a degraded answer looks like. Retrying harder is how a slow dependency becomes a ' +
            'dead one.'
    },
    {
        question: 'When is an event-driven interface the wrong choice?',
        a: 'When there are many consumers',
        b: 'When the payload is large',
        c: 'When the caller needs the outcome before it can answer its own caller',
        e: 'When ordering matters',
        mmr: 400,
        tags: ['Query Styles', 'API Design'],
        explanation: 'Events decouple in time, which is precisely what you cannot afford when a synchronous caller is ' +
            'blocked on the result — you end up building request-response over a broker, with worse tooling. Many ' +
            'consumers is the case events are best at, and ordering and size are solvable constraints rather than ' +
            'disqualifiers.'
    },
    {
        setup: 'Retries at three layers each triple the load during a partial outage.',
        question: 'What is the name and the fix?',
        a: 'Thundering herd, fixed by caching',
        b: 'Backpressure, fixed by queueing',
        c: 'Retry amplification, fixed by retrying at one layer with a budget and jittered backoff',
        e: 'Cascading failure, fixed by more replicas',
        mmr: 400,
        tags: ['Contracts, Limits & Evolution', 'Reliability'],
        explanation: 'Nested retries multiply, so a service already struggling receives many times its normal load ' +
            'exactly when it can least take it. Choosing one layer to retry at, bounding total attempts with a budget, ' +
            'and adding jitter so clients do not synchronise, are the standard answers. More replicas fund the ' +
            'amplification rather than stopping it.'
    },
    {
        question: 'What does a well-chosen API error taxonomy make possible?',
        a: 'Smaller responses',
        b: 'Automatic retries of every failure',
        c: 'A client that can tell retryable from terminal without reading prose',
        e: 'Localisation of messages',
        mmr: 400,
        tags: ['REST Design & Usability', 'Error Handling'],
        explanation: 'The one distinction every caller needs is whether trying again could work, and if the taxonomy ' +
            'does not carry it, every client either retries everything or nothing. Both are wrong. Localisation and ' +
            'payload size are nice; a client that hammers you over a permanently invalid request is an outage.'
    },
    {
        setup: 'A team proposes GraphQL to stop clients over-fetching.',
        question: 'What cost must be on the table?',
        a: 'GraphQL cannot use HTTP caching at all',
        b: 'It requires a rewrite of the database',
        c: 'Query cost becomes client-controlled, so you now need depth and complexity limits',
        e: 'It cannot express mutations',
        mmr: 400,
        tags: ['Query Styles', 'API Design'],
        explanation: 'Handing clients the shape of the query hands them the shape of your load, and an innocent nested ' +
            'query can cost more than any endpoint you would have written. Depth limits, complexity budgets and ' +
            'persisted queries are the price of admission. HTTP caching is harder rather than impossible.'
    },
    {
        question: 'Why is "we will version it if we need to" a weak plan?',
        a: 'Versioning is always required',
        b: 'It delays documentation',
        c: 'Without a stated compatibility policy, clients cannot know what they are allowed to rely on',
        e: 'It prevents semantic versioning',
        mmr: 400,
        tags: ['Contracts, Limits & Evolution', 'Versioning'],
        explanation: 'The policy is the useful artefact — whether unknown fields must be ignored, whether enum values ' +
            'can be added, how long a deprecation runs. Absent one, every consumer picks its own assumptions and you ' +
            'discover them by breaking someone. The version number is the mechanism, and it is the cheap half.'
    },
    {
        setup: 'An internal API is used by twelve teams and every change needs sign-off from all of them.',
        question: 'What has gone wrong structurally?',
        a: 'Too few endpoints',
        b: 'Missing documentation',
        c: 'The interface has become a coordination point instead of a boundary',
        e: 'The wrong protocol was chosen',
        mmr: 400,
        tags: ['Contracts, Limits & Evolution', 'Organisation'],
        explanation: 'A boundary that requires everyone to agree before it moves has stopped decoupling anything and ' +
            'now costs more than the duplication it prevented. The usual answers are a compatibility policy that ' +
            'removes the need for sign-off, or splitting the interface so teams own the parts they use. It is an ' +
            'ownership problem, not a protocol one.'
    },
    {
        question: 'What is the practical test of a good API boundary?',
        a: 'It follows REST exactly',
        b: 'It exposes every capability of the service',
        c: 'Both sides can change independently without coordinating a release',
        e: 'It is generated from the database schema',
        mmr: 400,
        tags: ['Contracts, Limits & Evolution', 'API Design'],
        explanation: 'Independent deployability is the whole point of drawing the line, and it is observable: if a ' +
            'provider change routinely forces a consumer release, the boundary is decorative. Generating the surface ' +
            'from the schema guarantees the opposite by making your storage layout the contract.'
    }
];
exports.default = principalApiArchitectQuestions;
