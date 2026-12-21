"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apiDeveloperQuestions = [
    {
        setup: 'You plan a client that discovers write methods from the Allow header of live web resources.',
        question: 'What share of live URIs advertise PUT, PATCH or DELETE?',
        a: 'About half',
        b: 'About a quarter',
        c: 'Under 2 percent',
        e: 'Over 80 percent',
        mmr: 200,
        tags: ['HTTP Semantics & Caching', 'Allow Header'],
        explanation: 'Of 40,870 live URIs sampled in 2014, about 55 percent claimed GET and POST in the Allow header, and less than 2 percent claimed PUT, PATCH or DELETE. The sample is general web resources, not APIs that publish an OpenAPI description. In OpenAPI descriptions the full CRUD set is the most common.'
    },
    {
        setup: 'You generate a Swift client from your OpenAPI file and expect most version changes to be harmless.',
        question: 'What share of web API version changes broke clients?',
        a: 'Under 1 percent',
        b: 'About 5 percent',
        c: 'About 30 percent',
        e: 'About 90 percent',
        mmr: 200,
        tags: ['Contracts, Limits & Evolution', 'Breaking Changes'],
        explanation: 'In 13 version increments with 3,896 changes, 1,132 were breaking, and 424 of those needed manual migration guidance from the service developers. The services used OpenAPI or the Apodini framework with generated Swift clients. It is one study of 13 increments.'
    },
    {
        setup: 'You add ETags so clients can send If-None-Match, and a teammate expects this to remove the request cost.',
        question: 'What does a conditional request still cost when unchanged?',
        a: 'Full download',
        b: 'Nothing at all',
        c: 'A round trip',
        e: 'Double bandwidth',
        mmr: 200,
        tags: ['HTTP Semantics & Caching', 'Revalidation'],
        explanation: 'Web and proxy traces found that most cache revalidations find the cached copy unchanged, so a conditional request saves the transfer but still costs a round trip. The traces are from 1997 and 2010. They cover web objects, not API responses.'
    },
    {
        setup: 'You document a rate limit in your OpenAPI file so that client generators can read it.',
        question: 'How often do OpenAPI descriptions declare rate limit headers?',
        a: 'Most of them',
        b: 'About a third',
        c: 'Almost none',
        e: 'About half',
        mmr: 200,
        tags: ['Contracts, Limits & Evolution', 'Limit Headers'],
        explanation: 'OpenAPI has no construct for rate limits, and only 316 of 168,402 OpenAPI descriptions declared limit information through response headers. Limits that prose documentation states are not counted. The data covers public descriptions only.'
    },
    {
        setup: 'Your PUT handler appends a history row on each call, and a client retries it after a timeout.',
        question: 'What did semantic oracles find in 36 real APIs?',
        a: 'No faults',
        b: 'Two faults',
        c: '166 faults',
        e: '3,000 faults',
        mmr: 200,
        tags: ['HTTP Semantics & Caching', 'Method Semantics'],
        explanation: 'Fuzzing 36 real APIs with HTTP semantic oracles, such as a check that PUT is idempotent, found 166 faults that only a sequence of calls shows. The corpus is one research set, tested with one fuzzer, in a preprint. It counts faults, not their effect on clients.'
    },
    {
        setup: 'You add a REST linter to your OpenAPI pipeline, and the team treats a clean run as proof.',
        question: 'What recall did the REST linter reach on expert violations?',
        a: 'About 10 percent',
        b: 'About 35 percent',
        c: 'About 68 percent',
        e: '100 percent',
        mmr: 200,
        tags: ['REST Design & Usability', 'Design Linting'],
        explanation: 'Against 111 violations that seven API experts built, a research linter with 14 rules reached 91 percent precision and 68 percent recall, with recall from 46 to 100 percent per rule. A clean run can still miss about a third of the violations. It is one research prototype.'
    },
    {
        setup: 'Your API answers CORS preflights by matching the Origin header against a pattern you wrote by hand.',
        question: 'What share of CORS sites had an origin validation flaw?',
        a: 'Under 1 percent',
        b: 'About 5 percent',
        c: 'About 30 percent',
        e: 'About 75 percent',
        mmr: 200,
        tags: ['Contracts, Limits & Evolution', 'CORS Validation'],
        explanation: 'Of 6,862 sites in the Tranco top 50,000 that use CORS, 2,014, or 29.4 percent, had at least one flaw in origin validation. A flaw is a weak validation rule, not a confirmed attack on each site. The measurement is from 2023.'
    },
    {
        setup: 'Your team must change a field that many clients read, and a teammate wants to break it in place.',
        question: 'What did most practitioners do before a breaking change?',
        a: 'Broke it directly',
        b: 'Froze the API',
        c: 'Extended the API',
        e: 'Forked the service',
        mmr: 200,
        tags: ['Contracts, Limits & Evolution', 'Extension Workarounds'],
        explanation: 'All 17 practitioners in one study of 11 companies planned workarounds before a breaking change, and 11 of them extended the API by adding or duplicating endpoints, messages and fields. The study covers microservice APIs only. It reports what the teams did, not which choice works best.'
    },
    {
        setup: 'You set Cache-Control: no-store on responses with personal data and assume every client receives that header unchanged.',
        question: 'How often did networks edit a preset Cache-Control header?',
        a: 'Under 1 percent',
        b: 'About 25 percent',
        c: 'About 5 percent',
        e: 'About 90 percent',
        mmr: 200,
        tags: ['HTTP Semantics & Caching', 'Header Tampering'],
        explanation: 'One measurement across networks found that 25 percent modified HTTP headers, and 5 percent edited a preset Cache-Control header. It measures networks, not servers, and it does not measure how often API clients are affected. The study is from 2017.'
    },
    {
        setup: 'Your rate limiter reads a counter from Redis, checks it, then writes the new value in a second call.',
        question: 'What happens when simultaneous requests arrive at the limit?',
        a: 'Limit holds',
        b: 'Requests serialize',
        c: 'Extra admissions',
        e: 'Counter resets',
        mmr: 200,
        tags: ['Contracts, Limits & Evolution', 'Atomic Counters'],
        explanation: 'Laboratory trials with Redis and 1 to 64 workers, and with SQLite and PostgreSQL bursts, found that a read then write limiter admits more requests than its limit when requests arrive at the same time. A limiter whose admission is one atomic operation held the limit. No production traffic was tested.'
    },
];
exports.default = apiDeveloperQuestions;
