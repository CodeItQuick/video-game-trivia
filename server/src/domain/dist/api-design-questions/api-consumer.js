"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const apiConsumerQuestions = [
    {
        setup: 'Your endpoint fails to save an order but returns 200 with an error message in the body.',
        question: 'How often do real APIs misuse status codes this way?',
        a: 'Rare and random',
        b: 'Only in prototypes',
        c: 'Frequent and systematic',
        e: 'Fixed by frameworks',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'Status Code Misuse'],
        explanation: 'Static analysis of 2,625 real OpenAPI specifications and black box tests of 25 REST APIs found status code misuse frequent and systematic, such as a success code on a response that carries an error. The studies show that the misuse is common. They do not measure what it costs the clients.'
    },
    {
        setup: 'A teammate says real APIs mostly stick to GET and POST, so a full CRUD method set is unusual.',
        question: 'Which method set is most common in OpenAPI descriptions?',
        a: 'GET only',
        b: 'GET and POST',
        c: 'Full CRUD',
        e: 'POST only',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'Method Sets'],
        explanation: 'In 6,619 OpenAPI descriptions mined from open source repositories, the full CRUD set of GET, PUT, POST and DELETE was the most common method combination. Read only GET APIs came next, then GET and POST APIs, and POST only RPC APIs were a smaller group. The sample is open source descriptions from 2021.'
    },
    {
        setup: 'A client library treats every status other than 200 as an error, because its author assumes APIs rarely send others.',
        question: 'How varied are status codes in real API traffic?',
        a: 'Nearly all 200',
        b: 'Mostly server errors',
        c: 'Rich code mix',
        e: 'Only 2xx codes',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'Status Code Mix'],
        explanation: 'One day of 2015 mobile traffic from an Italian provider showed a rich set of status codes, mostly 2xx and 3xx, with errors mainly 404 and 403. A 2005 dataset reported in the same paper had only five codes, and 200 made up 88 percent. The data is one provider on one day.'
    },
    {
        setup: 'Your OpenAPI file documents the success responses of a protected endpoint, and nothing for a request without credentials.',
        question: 'Which response do public API descriptions most often omit?',
        a: '403 Forbidden',
        b: '404 Not Found',
        c: '401 Unauthorized',
        e: '500 Server Error',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'Undocumented Errors'],
        explanation: 'Static analysis of more than 2,300 public OpenAPI descriptions found a median of 20 design rule violations per API, and a missing Content-Type and a missing 401 response were the most frequent. The tool had 68 percent recall, so the real count can be higher. It checked descriptions, not running services.'
    },
    {
        setup: 'A teammate says a backward compatible API only ever grows, so no operation ever leaves it.',
        question: 'How do web APIs change in size over their history?',
        a: 'Only grow',
        b: 'Mostly shrink',
        c: 'Mostly grow',
        e: 'Stay fixed',
        mmr: 100,
        tags: ['Contracts, Limits & Evolution', 'API Growth'],
        explanation: 'OpenAPI descriptions mined from open source repositories, with histories of up to seven years, mostly grew in the number of operations, but some shrank. Size here counts operations only. The data covers public repository APIs, not private ones.'
    },
    {
        setup: 'A client team asks you to drop gzip on your JSON responses, because they think compression saves very little.',
        question: 'How much does gzip typically cut JSON payloads?',
        a: 'About 5 percent',
        b: 'About 25 percent',
        c: 'About 70 percent',
        e: 'About 99 percent',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'Compression'],
        explanation: 'Measurements found HTTP compression on over 95 percent of top websites, saving about 75 percent of page traffic, and gzip cut JSON and XML payloads by 60 to 80 percent. The data covers top websites in 2014 and mobile apps in 2025.'
    },
    {
        setup: 'A teammate assumes the servers and API descriptions you integrate with follow the HTTP specifications exactly.',
        question: 'How many deployed HTTP systems fully conform to the specs?',
        a: 'Nearly all',
        b: 'About half',
        c: 'Almost none',
        e: 'About a third',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'Spec Conformance'],
        explanation: 'Most of 9,990 live hosts broke at least one of 106 HTTP rules, and only about 1 percent of 3,916 OpenAPI documents had no violation of 390 rules. The studies do not show that each violation breaks a client. They show that full conformance is rare.'
    },
    {
        setup: 'Your API returns a plain status code and a one line message for every failure.',
        question: 'What do REST API designers report about standard error reporting?',
        a: 'Fully sufficient',
        b: 'Too detailed',
        c: 'Insufficient',
        e: 'Rarely used',
        mmr: 100,
        tags: ['REST Design & Usability', 'Error Reporting'],
        explanation: 'Interviews with ten REST API designers report that standard error reporting is not sufficient for end users or for debugging, and that specifications are often missing, vague or outdated. This is what the designers report from experience. It is not a measured rate.'
    },
    {
        setup: 'A senior developer says experienced developers read an API fine even when it breaks common REST design rules.',
        question: 'What did experience change in the REST comprehension experiment?',
        a: 'Removed the penalty',
        b: 'Halved the penalty',
        c: 'Made no difference',
        e: 'Reversed the penalty',
        mmr: 100,
        tags: ['REST Design & Usability', 'Rule Violations'],
        explanation: 'In a controlled experiment with 105 participants, versions that broke common REST design rules did significantly worse on comprehension for 11 of 12 rules, and experience made no difference. The participants read short API snippets. The experiment did not measure a real integration task.'
    },
    {
        setup: 'A teammate wants to move your API to HTTP/3, because they believe it is always faster than HTTP/2.',
        question: 'When does HTTP/3 give REST calls a clear gain?',
        a: 'On every network',
        b: 'On fast networks',
        c: 'On degraded networks',
        e: 'Only on localhost',
        mmr: 100,
        tags: ['HTTP Semantics & Caching', 'HTTP/3'],
        explanation: 'Measurements on thousands of websites found a sizable HTTP/3 benefit only on high latency, lossy or low bandwidth networks. For REST API calls, HTTP/3 cut latency by up to 31.2 percent only under severe degradation. On a good network the gain was small or absent.'
    },
];
exports.default = apiConsumerQuestions;
