"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalApiArchitectQuestions = [
    {
        setup: 'A teammate says most clients use a small core of your API, so the rest can change freely.',
        question: 'In popular Maven libraries, how many types went unused?',
        a: 'About half',
        b: 'About a third',
        c: 'Under 2 percent',
        e: 'About 75 percent',
        mmr: 400,
        tags: ['Contracts, Limits & Evolution', 'Hyrum Effect'],
        explanation: 'In the 94 most popular Maven libraries, for more than half of them fewer than 2 percent of types had no client, while 12 percent of types served 75 percent of clients. A small core carries most use, but almost every element still has a client. The data is Java library APIs and type use, not HTTP APIs or behavior.'
    },
    {
        setup: 'A reviewer argues that your API is fully RESTful, so its names must be good too.',
        question: 'How did REST patterns relate to naming in Google APIs?',
        a: 'Strongly positive',
        b: 'Strongly negative',
        c: 'Largely unrelated',
        e: 'Perfectly matched',
        mmr: 400,
        tags: ['REST Design & Usability', 'Naming Quality'],
        explanation: 'In Google APIs, most pairs of REST patterns and linguistic patterns showed no or a negligible relationship. A thesis on ten other public APIs found weak relations, but its linguistic detector proved inaccurate. The finding holds for Google APIs only.'
    },
    {
        setup: 'You plan a sliding window log limiter for one million users at 100 requests each.',
        question: 'About how much memory does that log need?',
        a: 'About 16 MB',
        b: 'About 80 MB',
        c: 'About 800 MB',
        e: 'About 80 GB',
        mmr: 400,
        tags: ['Contracts, Limits & Evolution', 'Limiter Memory'],
        explanation: 'A sliding window log stores one timestamp per request, so for one million users at a limit of 100 it needs about 800 MB, while a token bucket needs about 16 MB. The figures come from arithmetic and a Redis implementation in one preprint. A review states the same proportional cost.'
    },
    {
        setup: 'You must choose a synchronous call or a queue between two services that face heavy load spikes.',
        question: 'Which interface stayed stable under heavy load?',
        a: 'Synchronous calls',
        b: 'Neither one',
        c: 'Queue based',
        e: 'Both equally',
        mmr: 400,
        tags: ['Query Styles', 'Async Interfaces'],
        explanation: 'Lab load tests of microservice prototypes found that an asynchronous queue based interface stayed stable under load where synchronous request response degraded. At light load, request response gave better latency. The comparison is at one service boundary, not a whole system architecture.'
    },
    {
        setup: 'A teammate rejects distributed rate limiting across your nodes, because they expect heavy latency overhead.',
        question: 'What overhead did distributed limiters add in experiments?',
        a: 'About 50 percent',
        b: 'About 20 percent',
        c: 'Under 3 percent',
        e: 'About 10 percent',
        mmr: 400,
        tags: ['Contracts, Limits & Evolution', 'Distributed Limits'],
        explanation: 'A load balancer approach kept latency overhead below 1 percent in some configurations, and distributed limiters policed thousands of flows with less than 3 percent overhead. The experiments ran on Google Cloud Platform and on a 2007 network design. Overhead depends on configuration and state synchronization.'
    },
    {
        setup: 'Agent clients on Anthropic models call your API, and your validation errors give a plain English diagnosis only.',
        question: 'What did machine readable recovery hints add for agents?',
        a: 'No change',
        b: 'About 5 points',
        c: 'About 40 points',
        e: 'About 90 points',
        mmr: 400,
        tags: ['REST Design & Usability', 'Agent Recovery'],
        explanation: 'Machine readable recovery suggestions in validation errors raised LLM agent task completion by 36.7 to 40.0 percentage points on Anthropic models, but the lift was not significant on gpt-4o-mini. It was a pilot with 30 runs per cell on APIs that the authors built, in a preprint. It applies to agent clients only.'
    },
    {
        setup: 'A team proposes GraphQL and says a nesting depth limit will bound the cost of any query.',
        question: 'What did depth limited queries still cause on GitHub?',
        a: 'Bounded responses',
        b: 'Smaller payloads',
        c: 'Exponential responses',
        e: 'Faster replies',
        mmr: 400,
        tags: ['Query Styles', 'Depth Limits'],
        explanation: 'On the GitHub and Yelp GraphQL APIs, queries inside the depth limit still produced exponential responses, timeouts or rate limit overruns through large nested lists. Both APIs also used other limits, and those were bypassed too. The measurements are from 2017 to 2020.'
    },
    {
        setup: 'A teammate says API versioning has one standard form, so you can copy any provider\'s scheme.',
        question: 'How many version identifier formats appeared across mined specifications?',
        a: 'One standard',
        b: 'About three',
        c: 'Over 50',
        e: 'About ten',
        mmr: 400,
        tags: ['Contracts, Limits & Evolution', 'Version Formats'],
        explanation: 'Across 603,293 API specifications, developers used more than 50 version identifier formats and a mix of metadata, URL, header and dynamic versioning. Some APIs served up to 14 versions at the same time. It describes how providers version, not which method works best.'
    },
    {
        setup: 'Twelve teams consume your internal API, and several stay on old versions for years.',
        question: 'What do providers report outdated consumers cause?',
        a: 'Faster evolution',
        b: 'Lower costs',
        c: 'Design degradation',
        e: 'Better coverage',
        mmr: 400,
        tags: ['Contracts, Limits & Evolution', 'Consumer Lock In'],
        explanation: 'In 17 interviews across 11 companies, providers reported that consumers on outdated versions push the API toward design degradation, with tight organizational coupling and consumer lock in as the result. The degradation is what participants report. It is not a measured design metric.'
    },
    {
        setup: 'You change a timestamp field from UTC to local time, and the schema stays the same.',
        question: 'How many of 17 practitioners treated such changes as breaking?',
        a: 'All 17',
        b: 'About 12',
        c: 'Only 5',
        e: 'None of them',
        mmr: 400,
        tags: ['Contracts, Limits & Evolution', 'Behavioral Changes'],
        explanation: 'All 17 interviewed practitioners counted deletions and renames as breaking, but only 5 treated behavioral changes, such as a changed timezone, as breaking. Some made behavioral changes on purpose to avoid structural ones. The study covers 17 practitioners in 11 companies.'
    },
];
exports.default = principalApiArchitectQuestions;
