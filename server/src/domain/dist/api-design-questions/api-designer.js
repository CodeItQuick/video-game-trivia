"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apiDesignerQuestions = [
    {
        setup: 'You set a fixed window limiter to 100 requests per minute, and a client bursts across the minute boundary.',
        question: 'How many requests can pass in sixty seconds?',
        a: 'Exactly 100',
        b: 'About 110',
        c: 'About 200',
        e: 'About 1,000',
        mmr: 300,
        tags: ['Contracts, Limits & Evolution', 'Window Boundaries'],
        explanation: 'A fixed window or token bucket limiter set to L requests per window can admit about twice L within one window span at a window boundary. Only a sliding window log enforces the limit exactly. The evidence is synthetic traces and Redis implementations, not production traffic.'
    },
    {
        setup: 'You plan semantic versions such as 2.3.1 in every endpoint path of your microservice API.',
        question: 'How did most microservice teams in one study version?',
        a: 'Semantic versions',
        b: 'Date stamps',
        c: 'Integer versions',
        e: 'No versions',
        mmr: 300,
        tags: ['Contracts, Limits & Evolution', 'Version Identifiers'],
        explanation: 'All 17 practitioners in 11 companies raised the API version on a breaking change, 12 used integers such as v1 and v2, and the endpoint carried only the major version. It is one interview study of microservice APIs. It describes practice, not which scheme works best.'
    },
    {
        setup: 'Your export endpoint accepts a format parameter, and its allowed values appear only in the description prose.',
        question: 'What share of OpenAPI parameters declare a checkable constraint?',
        a: 'About 75 percent',
        b: 'About 50 percent',
        c: 'About 15 percent',
        e: 'Under 1 percent',
        mmr: 300,
        tags: ['REST Design & Usability', 'Parameter Constraints'],
        explanation: 'Of 721,320 parameters in 2,501 published OpenAPI documents, 15.2 percent declared any machine checkable constraint and 7.5 percent an enumeration. In 40.1 percent of the documents, at least one constraint appeared only in prose. The study is a preprint.'
    },
    {
        setup: 'A teammate wants level 3 hypermedia in your API, because they say experts treat it as the critical layer.',
        question: 'How did experts rate the Richardson level 3 rules?',
        a: 'Most critical',
        b: 'Equally critical',
        c: 'Less important',
        e: 'Not rated',
        mmr: 300,
        tags: ['REST Design & Usability', 'Hypermedia Rules'],
        explanation: 'In a Delphi study, eight industry web API experts rated 82 design rules: 28 high, 17 medium and 37 low. They rated the rules for Richardson level 2 as critical and the rules for level 3 as less important. It measures perceived importance, not an effect on quality.'
    },
    {
        setup: 'Your release gate blocks every change that a syntactic OpenAPI diff flags as breaking.',
        question: 'What did semantic classification cut against syntactic detectors?',
        a: 'Missed breaks',
        b: 'Diff runtime',
        c: 'False alarms',
        e: 'Spec size',
        mmr: 300,
        tags: ['Contracts, Limits & Evolution', 'Change Detection'],
        explanation: 'On 624 version pairs from six providers, an approach that classified the meaning of each change cut false positives by 63.1 percent against syntactic methods. A syntactic gate therefore blocks many changes that do not break clients. Precision and recall were measured on 112 endpoint changes.'
    },
    {
        setup: 'Your API returns 200 with a friendly not found page when a resource is missing.',
        question: 'What share of custom 404 pages returned a success code?',
        a: 'About 2 percent',
        b: 'About 10 percent',
        c: 'About half',
        e: 'Nearly all',
        mmr: 300,
        tags: ['HTTP Semantics & Caching', 'Soft 404s'],
        explanation: 'Of about 62,000 custom 404 pages found by following 11 million redirecting URIs, 47 percent returned a success code for missing content. The pages came from a web archive crawl. They are web pages, not API endpoints.'
    },
    {
        setup: 'A client sends an out of range limit value, and the constraint lives only in your documentation prose.',
        question: 'How did prose only constraints fail against live endpoints?',
        a: 'Honest errors',
        b: 'Server crashes',
        c: 'Silent failures',
        e: 'Slow timeouts',
        mmr: 300,
        tags: ['REST Design & Usability', 'Silent Failures'],
        explanation: 'Against live endpoints of 27 vendors, machine checkable constraints returned an honest error in 111 of 111 cases, while prose only constraints failed silently in 44 of 61. The tests used 219 perturbations through one aggregation layer. The study is a preprint.'
    },
    {
        setup: 'You adopt one company\'s published REST style guide, because a teammate says all such guides agree.',
        question: 'What did a comparison of company style guides find?',
        a: 'Full agreement',
        b: 'Minor wording gaps',
        c: 'Inconsistent topics',
        e: 'Mostly copied rules',
        mmr: 300,
        tags: ['REST Design & Usability', 'Style Guides'],
        explanation: 'A comparison of 32 published guideline sets, each from a different company, found a lack of consistency on several topics and different readings of simple and intuitive. Interviews with 16 experts found that practitioners tailor guidelines to their own organization. It compares guideline text, not the APIs built with it.'
    },
    {
        setup: 'You expose an internal event schema to partners and promise to keep it backward compatible.',
        question: 'What did practitioners say backward compatibility increases?',
        a: 'Release speed',
        b: 'Test coverage',
        c: 'Technical debt',
        e: 'Client churn',
        mmr: 300,
        tags: ['Contracts, Limits & Evolution', 'Compatibility Cost'],
        explanation: 'In interviews with 17 practitioners in 11 companies, 9 said that backward compatibility increases technical debt in the APIs that they publish. The APIs were REST and event driven microservice APIs. It is interview data, not a measured debt metric.'
    },
    {
        setup: 'You copy field names from a competitor\'s cloud API, and you expect a shared vocabulary across providers.',
        question: 'What share of cloud API terms were provider unique?',
        a: 'About 10 percent',
        b: 'About 30 percent',
        c: 'About 90 percent',
        e: 'About half',
        mmr: 300,
        tags: ['REST Design & Usability', 'Shared Vocabulary'],
        explanation: 'Across 16 cloud computing REST APIs, 3,561 of 3,947 terms, about 90 percent, were used by only one provider. It covers one domain. It measures shared words, not whether clients find the APIs harder to use.'
    },
];
exports.default = apiDesignerQuestions;
