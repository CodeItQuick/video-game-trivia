"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apiConsumerQuestions = [
    {
        setup: 'A client asks for a user id that does not exist.',
        question: 'Which status does the server return?',
        a: '400 Bad Request',
        b: '204 No Content',
        c: '404 Not Found',
        e: '500 Internal Server Error',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'Status Codes'],
        explanation: 'The request was well formed and the resource is simply absent, which is exactly 404. A 400 says ' +
            'the request itself was malformed, so the client should stop rather than try a different id. 204 says the ' +
            'operation succeeded with nothing to return, and 500 blames the server for a fault it does not have.'
    },
    {
        question: 'What does it mean for an HTTP method to be safe?',
        a: 'It requires authentication',
        b: 'It is encrypted in transit',
        c: 'It is not expected to change server state',
        e: 'It can be retried without duplicating an effect',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'Semantics'],
        explanation: 'Safe means read-only in intent: GET and HEAD may be prefetched, cached and crawled precisely ' +
            'because they should not change anything. Retrying without duplicating an effect is idempotence, which is ' +
            'a related but weaker property — DELETE is idempotent and not safe. Neither has anything to do with TLS or ' +
            'auth.'
    },
    {
        setup: 'A POST creates an order and the client needs the new order back.',
        question: 'Which response is right?',
        a: '200 OK with an empty body',
        b: '302 Found',
        c: '201 Created with a Location header and the order',
        e: '202 Accepted with the order',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'REST'],
        explanation: '201 says a resource now exists, and Location says where, which is the pair a client needs to ' +
            'address it later. 202 means the work is only queued and the resource may not exist yet, so returning the ' +
            'order with it is a contradiction. 302 is a redirect and has nothing to do with creation.'
    },
    {
        question: 'What is the difference between 401 and 403?',
        a: 'They are interchangeable',
        b: '401 is for users, 403 is for services',
        c: '401 means not authenticated, 403 means authenticated but not allowed',
        e: '401 is temporary and 403 is permanent',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'Security'],
        explanation: '401 invites the client to authenticate and should carry a WWW-Authenticate header; retrying with ' +
            'credentials may work. 403 says the identity is established and still not permitted, so retrying with the ' +
            'same credentials will not help. Sending 401 for an authorisation failure sends clients into a pointless ' +
            'login loop.'
    },
    {
        setup: 'Your JSON response body is a bare array of orders.',
        question: 'What have you given up?',
        a: 'The ability to compress the response',
        b: 'Support for older clients',
        c: 'Anywhere to add paging or metadata later without breaking parsers',
        e: 'The ability to return an error',
        mmr: 100,
        tags: ['Contracts, Limits & Evolution', 'Versioning'],
        explanation: 'A top-level array has no room for a sibling field, so adding a next-page cursor or a total count ' +
            'later means changing the shape and breaking every client. Wrapping the list in an object costs one key ' +
            'today and keeps the response extensible. Compression and error handling are unaffected.'
    },
    {
        question: 'What does the Content-Type header describe?',
        a: 'What the client will accept',
        b: 'The character encoding only',
        c: 'The media type of the body being sent',
        e: 'The HTTP version in use',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'Fundamentals'],
        explanation: 'Content-Type labels the body in this message, so the receiver knows how to parse it. Accept is ' +
            'the other direction: what the client is willing to receive. Getting them the wrong way round is a common ' +
            'cause of a server ignoring a body it was perfectly able to read.'
    },
    {
        setup: 'A client sends the same POST twice because the first response was lost.',
        question: 'What happens by default?',
        a: 'The server rejects the duplicate',
        b: 'Nothing, POST is idempotent',
        c: 'Two resources are created',
        e: 'The second request returns the first result',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'Idempotency'],
        explanation: 'POST is neither safe nor idempotent, so two identical POSTs mean two creations unless you have ' +
            'done something about it. A client cannot tell a lost request from a lost response, so it will retry. ' +
            'Making the second call a lookup takes an idempotency key or a natural unique constraint.'
    },
    {
        question: 'Why should an API return errors in a consistent machine-readable shape?',
        a: 'It makes responses smaller',
        b: 'It is required by HTTP',
        c: 'So a client can branch on the failure instead of matching on prose',
        e: 'So errors can be cached',
        mmr: 100,
        tags: ['REST Design & Usability', 'Error Handling'],
        explanation: 'A stable code lets a client distinguish "card declined" from "card expired" and act differently, ' +
            'while a human-readable message is free to change. Parsing prose makes the message part of the contract, ' +
            'so improving the wording breaks callers. RFC 9457 problem details is a ready-made shape for this.'
    },
    {
        setup: 'A collection endpoint returns every row in the table.',
        question: 'What is the problem?',
        a: 'It cannot be cached',
        b: 'It violates REST',
        c: 'The response size is unbounded and grows with the data',
        e: 'It requires a POST instead',
        mmr: 100,
        tags: ['REST Design & Usability', 'Pagination'],
        explanation: 'An endpoint whose cost depends on how successful the product is will eventually time out, ' +
            'exhaust memory, or both, and it will do so in production rather than in a test with fifty rows. Paging ' +
            'with a default limit bounds the work per request. Caching and REST compliance are beside the point.'
    },
    {
        question: 'What does HTTPS give you that HTTP does not?',
        a: 'Faster responses',
        b: 'Authentication of the client',
        c: 'Confidentiality and integrity in transit, plus proof of the server identity',
        e: 'Guaranteed delivery',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'Security'],
        explanation: 'TLS encrypts the exchange, detects tampering, and lets the client verify it is talking to the ' +
            'host it named. It says nothing about who the client is — that is what credentials are for — and nothing ' +
            'about delivery. Modern connections are often faster over HTTPS, but that is HTTP/2 rather than the ' +
            'encryption.'
    }
];
exports.default = apiConsumerQuestions;
