"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apiDeveloperQuestions = [
    {
        question: 'Which of these methods is idempotent but not safe?',
        a: 'GET',
        b: 'POST',
        c: 'DELETE',
        e: 'PATCH',
        mmr: 200,
        tags: ['HTTP Semantics & Caching', 'Idempotency'],
        explanation: 'Deleting the same resource twice leaves the same end state, so DELETE is idempotent, and it ' +
            'plainly changes things, so it is not safe. GET is both safe and idempotent. POST is neither. PATCH is ' +
            'generally not idempotent, because a patch can describe a relative change such as "add one".'
    },
    {
        setup: 'You must add a required field to a request body used by clients you do not control.',
        question: 'What does that make the change?',
        a: 'A patch release',
        b: 'A safe additive change',
        c: 'A breaking change, because existing valid requests become invalid',
        e: 'Breaking only for clients that send the field',
        mmr: 200,
        tags: ['Contracts, Limits & Evolution', 'Versioning'],
        explanation: 'Every request that was accepted yesterday is rejected today, which is the definition of ' +
            'breaking, whatever the version number says. Adding an optional field with a default is the additive form ' +
            'of the same idea, and it is the reason "make it required later, after the field is populated" is such a ' +
            'common migration path.'
    },
    {
        question: 'What does an ETag with If-None-Match buy you?',
        a: 'Authentication of the response',
        b: 'Compression of unchanged bodies',
        c: 'A 304 with no body when the client already holds the current version',
        e: 'Ordering of concurrent requests',
        mmr: 200,
        tags: ['HTTP Semantics & Caching', 'Caching'],
        explanation: 'The client sends the tag it holds, and the server answers 304 Not Modified when nothing has ' +
            'changed, so the bytes never cross the wire. The same tag with If-Match gives you optimistic concurrency ' +
            'on writes: the update is refused if someone else changed the resource first.'
    },
    {
        setup: 'A rate limiter rejects a client that has run out of quota.',
        question: 'What should the response carry?',
        a: '403 with no extra headers',
        b: '503 and a generic message',
        c: '429 and a Retry-After header',
        e: '400 with the quota in the body',
        mmr: 200,
        tags: ['Contracts, Limits & Evolution', 'Rate Limiting'],
        explanation: '429 Too Many Requests names the condition, and Retry-After tells the client when to come back so ' +
            'it can back off instead of hammering. 503 says the service is down, which sends a well-behaved client ' +
            'into failover it does not need. 403 tells it to stop forever.'
    },
    {
        question: 'What is the practical difference between PUT and PATCH?',
        a: 'PUT is for creation and PATCH for update',
        b: 'PUT requires an id and PATCH does not',
        c: 'PUT replaces the resource with the body, PATCH describes a partial change',
        e: 'PATCH is idempotent and PUT is not',
        mmr: 200,
        tags: ['HTTP Semantics & Caching', 'REST'],
        explanation: 'PUT is a full replacement, so a field left out of the body is a field you asked to clear — the ' +
            'usual source of silent data loss when clients treat it as a partial update. PATCH sends only the delta. ' +
            'PUT is idempotent; PATCH generally is not.'
    },
    {
        setup: 'Your API paginates with page numbers and rows are inserted while a client walks the pages.',
        question: 'What does the client see?',
        a: 'An error on the next page',
        b: 'The new rows at the end',
        c: 'Rows shifted across the page boundary, so some are repeated or skipped',
        e: 'A stale snapshot of page one',
        mmr: 200,
        tags: ['REST Design & Usability', 'Pagination'],
        explanation: 'Offset paging re-evaluates the ordering on every request, so an insert before the current ' +
            'position pushes a row from page two onto page three and the client never sees it. Cursor paging anchored ' +
            'to the last row seen is stable under concurrent writes, which is why it is the right default for a ' +
            'changing collection.'
    },
    {
        question: 'Why does a browser send a preflight OPTIONS request?',
        a: 'To measure latency',
        b: 'To negotiate compression',
        c: 'To ask whether a cross-origin request with these headers and method is allowed',
        e: 'To fetch the API schema',
        mmr: 200,
        tags: ['Contracts, Limits & Evolution', 'CORS'],
        explanation: 'For anything beyond a simple request the browser asks first and only sends the real request if ' +
            'the server permits the origin, method and headers. The check is enforced by the browser to protect the ' +
            'user, not by the server to protect itself — a non-browser client ignores CORS entirely, which is why CORS ' +
            'is not an access control.'
    },
    {
        setup: 'A field must be removed from a widely used response.',
        question: 'What is the sequence?',
        a: 'Remove it and bump the major version',
        b: 'Remove it in a patch release',
        c: 'Announce it, watch usage fall to zero, then remove it',
        e: 'Return null for it forever',
        mmr: 200,
        tags: ['Contracts, Limits & Evolution', 'Versioning'],
        explanation: 'Deprecation is a measurement problem before it is a release problem: you need to know who is ' +
            'still reading the field, which means instrumenting it and giving clients a window. A major version bump ' +
            'is a legitimate vehicle but does not by itself tell you whether anyone has moved.'
    },
    {
        question: 'What does Cache-Control: no-store mean?',
        a: 'Revalidate before using the cached copy',
        b: 'Cache only in the browser',
        c: 'Do not write this response to any cache',
        e: 'Cache for zero seconds',
        mmr: 200,
        tags: ['HTTP Semantics & Caching', 'Caching'],
        explanation: 'no-store forbids keeping the response at all, which is what you want for a body containing ' +
            'someone else\'s personal data. no-cache is the one that permits storage but demands revalidation before ' +
            'reuse, and max-age=0 is a stored response that is immediately stale. The names are famously misleading.'
    },
    {
        setup: 'An endpoint accepts a JSON body and a client sends a 40 MB document.',
        question: 'What must the server do first?',
        a: 'Parse it and validate the fields',
        b: 'Stream it to storage',
        c: 'Reject it against a declared size limit before parsing',
        e: 'Compress it',
        mmr: 200,
        tags: ['Contracts, Limits & Evolution', 'Security'],
        explanation: 'Parsing is the expensive step, so a limit enforced after parsing has already spent the memory an ' +
            'attacker wanted to spend. Bounding the body up front turns a resource-exhaustion vector into a 413. This ' +
            'is the same reasoning as validating at the boundary rather than deep in the handler.'
    }
];
exports.default = apiDeveloperQuestions;
