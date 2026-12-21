"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apiDesignerQuestions = [
    {
        setup: 'A payment endpoint accepts an Idempotency-Key header.',
        question: 'What must be stored with the key for it to work?',
        a: 'The key alone',
        b: 'The key and a timestamp',
        c: 'The key and the response, written in the same transaction as the effect',
        e: 'The key and the client id',
        mmr: 300,
        tags: ['Contracts, Limits & Evolution', 'Idempotency'],
        explanation: 'The retry has to return what the first call returned, so the stored response is the point, and ' +
            'it must commit atomically with the charge or a crash between them leaves a key claiming success for work ' +
            'that rolled back. Storing only the key lets you reject the retry but not answer it, which is worse than ' +
            'useless to the client.'
    },
    {
        question: 'What is the strongest argument against versioning an API in the URL path?',
        a: 'It is longer to type',
        b: 'Proxies cannot route it',
        c: 'It versions every resource at once, so one breaking change duplicates the whole surface',
        e: 'It cannot be cached',
        mmr: 300,
        tags: ['Contracts, Limits & Evolution', 'Versioning'],
        explanation: 'A /v2 prefix moves every endpoint whether or not it changed, and you then maintain two of ' +
            'everything. Per-resource or media-type versioning keeps the blast radius at the thing that broke. Path ' +
            'versioning is still popular because it is obvious in a log and trivial to route, which is a real ' +
            'engineering trade rather than a mistake.'
    },
    {
        setup: 'A long-running export takes minutes and clients keep timing out on the POST.',
        question: 'What shape fixes it?',
        a: 'Raise the client timeout',
        b: 'Stream the response as it is built',
        c: '202 with a status resource the client polls or subscribes to',
        e: 'Return 200 immediately and email the result',
        mmr: 300,
        tags: ['REST Design & Usability', 'Async'],
        explanation: 'Accepting the work and handing back somewhere to watch it decouples the request lifetime from ' +
            'the job lifetime, so a dropped connection costs nothing and the job survives a client restart. Raising ' +
            'timeouts moves the failure rather than removing it, and streaming still ties the job to one connection.'
    },
    {
        question: 'Why is HATEOAS rarely implemented in practice?',
        a: 'It is not part of REST',
        b: 'It cannot be expressed in JSON',
        c: 'Most clients are written against fixed URL templates, so the links go unused',
        e: 'It breaks caching',
        mmr: 300,
        tags: ['REST Design & Usability', 'REST'],
        explanation: 'The value of hypermedia is a client that discovers transitions at runtime, and almost no ' +
            'hand-written client does that — it hardcodes the paths from the docs, so the server pays to emit links ' +
            'nobody follows. It is a genuine part of Fielding\'s REST, which is why "RESTful" as commonly used means ' +
            'something looser.'
    },
    {
        setup: 'Two services must agree on a contract, and integration tests between them are slow and flaky.',
        question: 'What testing approach targets this directly?',
        a: 'More end-to-end tests',
        b: 'Snapshot testing the responses',
        c: 'Consumer-driven contract tests, verified against each side independently',
        e: 'Load testing the provider',
        mmr: 300,
        tags: ['Contracts, Limits & Evolution', 'Testing'],
        explanation: 'The consumer records what it actually relies on, and the provider verifies that contract in its ' +
            'own pipeline, so neither build needs the other running. That catches the breakage end-to-end tests catch, ' +
            'without the shared environment that makes them slow and flaky. Snapshots pin the whole response, ' +
            'including fields nobody reads.'
    },
    {
        question: 'What does a 409 Conflict properly signal?',
        a: 'The request was malformed',
        b: 'The client lacks permission',
        c: 'The request conflicts with the current state, and the client may be able to resolve it',
        e: 'The server is overloaded',
        mmr: 300,
        tags: ['HTTP Semantics & Caching', 'Status Codes'],
        explanation: '409 is for a state clash the client could act on: an edit against a stale version, or a name ' +
            'already taken. It is distinct from 422, which says the body was understood but semantically invalid, and ' +
            'from 412, which is a precondition you explicitly set failing. Using 400 for all of these leaves the ' +
            'client nothing to branch on.'
    },
    {
        setup: 'An API returns a customer object that embeds every order, and orders are unbounded.',
        question: 'What is the design error?',
        a: 'Embedding is always wrong',
        b: 'It should use GraphQL',
        c: 'A response whose size is unbounded is a resource with no defined cost',
        e: 'Orders belong in a header',
        mmr: 300,
        tags: ['REST Design & Usability', 'Pagination'],
        explanation: 'Embedding a bounded relationship is often the right call and saves a round trip; embedding an ' +
            'unbounded one means the endpoint\'s cost is set by your most successful customer. The fix is a link or a ' +
            'paged sub-resource, not a rule against embedding. GraphQL has the same problem with a different syntax.'
    },
    {
        question: 'What does an API gateway give you that per-service handling does not?',
        a: 'Lower latency',
        b: 'Stronger type checking',
        c: 'One place for auth, rate limiting and routing, at the cost of a shared failure domain',
        e: 'Automatic versioning',
        mmr: 300,
        tags: ['REST Design & Usability', 'API Design'],
        explanation: 'Cross-cutting concerns land once instead of in every service, which is a real reduction in ' +
            'duplicated risk. The bill is a component every request passes through, so its outage is everyone\'s and ' +
            'its config becomes contended. It adds a hop, so it does not lower latency.'
    },
    {
        setup: 'You are asked to expose an internal event stream to external partners.',
        question: 'What is the first thing to settle?',
        a: 'Which broker to use',
        b: 'The serialisation format',
        c: 'That the internal schema becomes a public contract you can no longer change freely',
        e: 'The retention period',
        mmr: 300,
        tags: ['Contracts, Limits & Evolution', 'Versioning'],
        explanation: 'Publishing an internal shape couples your refactoring freedom to somebody else\'s release ' +
            'schedule, and that is a decision about ownership rather than about technology. The usual answer is a ' +
            'translated public event with its own schema and its own version policy. Broker, format and retention all ' +
            'follow from that.'
    },
    {
        question: 'Why prefer a cursor over a timestamp for stream pagination?',
        a: 'Cursors are shorter',
        b: 'Timestamps cannot be indexed',
        c: 'Two records can share a timestamp, so a timestamp cannot name a unique position',
        e: 'Cursors survive clock changes only',
        mmr: 300,
        tags: ['REST Design & Usability', 'Pagination'],
        explanation: 'Resuming after a timestamp either repeats every record in that same instant or skips them, ' +
            'because the timestamp does not identify one row. An opaque cursor encodes a total order — typically the ' +
            'timestamp plus a tiebreaker — so resumption is exact. It is also opaque, which keeps you free to change ' +
            'what is inside it.'
    }
];
exports.default = apiDesignerQuestions;
