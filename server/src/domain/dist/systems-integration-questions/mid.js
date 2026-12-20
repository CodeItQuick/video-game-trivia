"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midQuestions = [
    {
        setup: 'A vendor API says it follows semantic versioning, where only a major version may break clients.',
        question: 'How many such web APIs keep that promise consistently?',
        a: 'Nearly all',
        b: 'About 90 percent',
        c: 'Roughly a sixth',
        e: 'None at all',
        mmr: 200,
        tags: ['Provider APIs & Documentation', 'Versioning'],
        explanation: 'Of 3,075 web APIs that use semantic versioning, 517 consistently released a major version for a breaking change, and 1,970 sometimes broke clients in a minor or patch version. The data comes from open-source OpenAPI descriptions.'
    },
    {
        setup: 'You depend on an operation in a public web API, and the provider plans to drop it.',
        question: 'How often do providers deprecate an operation before removal?',
        a: 'Almost always',
        b: 'About half',
        c: 'Almost never',
        e: 'Most times',
        mmr: 200,
        tags: ['Provider APIs & Documentation', 'Deprecation'],
        explanation: 'Of 41,627 OpenAPI APIs, 0.6 percent deprecated operations before they removed them, and 24.6 percent removed operations with no warning. Do not rely on a deprecation notice to give you time.'
    },
    {
        setup: 'The customer API that you call marks one of your operations as deprecated.',
        question: 'How often is a deprecated operation later removed?',
        a: 'Almost always',
        b: 'About half',
        c: 'About 5 percent',
        e: 'About 30 percent',
        mmr: 200,
        tags: ['Provider APIs & Documentation', 'Deprecation'],
        explanation: 'In the same collection of OpenAPI descriptions, only 5.2 percent of explicitly deprecated operations ended with a removal. A deprecation flag says little about when, or if, the operation goes.'
    },
    {
        setup: 'A provider releases version 3 of its web API. You plan to stay on version 2 for a year.',
        question: 'What often blocks that plan?',
        a: 'Library licensing',
        b: 'Client caching',
        c: 'Provider shutdown',
        e: 'Compiler errors',
        mmr: 200,
        tags: ['Provider APIs & Documentation', 'Forced Migration'],
        explanation: 'Studies of popular web APIs found that the provider often stops serving the old version, so the client cannot stay on it. Unlike a library, you cannot pin a web API that you do not host.'
    },
    {
        setup: 'You interview developers who maintain clients of large web APIs about version changes.',
        question: 'Who do they say sets the pace of change?',
        a: 'Client teams',
        b: 'Standards bodies',
        c: 'The provider',
        e: 'End users',
        mmr: 200,
        tags: ['Provider APIs & Documentation', 'Forced Migration'],
        explanation: 'Interviewed developers and a national developer survey report that the provider sets the pace of change and the client developers must follow it. Plan capacity for changes that you did not choose.'
    },
    {
        setup: 'Developers rated the problems in the API documentation that they use at work.',
        question: 'Which documentation problems did they rate most severe?',
        a: 'Dated layout',
        b: 'Too many examples',
        c: 'Ambiguity and errors',
        e: 'Long pages',
        mmr: 200,
        tags: ['Provider APIs & Documentation', 'Doc Defects'],
        explanation: 'Two surveys found ambiguity, incompleteness and incorrectness to be the most severe documentation problems. Some developers changed to another API because of them. Presentation problems ranked lower.'
    },
    {
        setup: 'A library update changes behavior. It now throws an exception when a precondition fails.',
        question: 'How well did library developers document those exceptions?',
        a: 'Thoroughly',
        b: 'Mostly well',
        c: 'Inadequately',
        e: 'Always fully',
        mmr: 200,
        tags: ['Provider APIs & Documentation', 'Behavioral Changes'],
        explanation: 'In Java and Maven, library developers did not adequately document the exceptions that precondition violations threw in behavioral breaking changes. A client usually learns about them from a failing test or from production.'
    },
    {
        setup: 'You review the problem areas that developers report in data pipelines that take in outside data.',
        question: 'Which problem area stands apart from the processing stages?',
        a: 'Code style',
        b: 'Log rotation',
        c: 'Compatibility issues',
        e: 'Unit naming',
        mmr: 200,
        tags: ['Standards & Data Exchange', 'Compatibility'],
        explanation: 'The study found that compatibility issues form a separate problem area, in addition to the usual processing stages of a pipeline. Data from another system brings its own kind of failure.'
    },
    {
        setup: 'Your integration hangs on a slow customer endpoint, and you trace the hang to timeout handling.',
        question: 'Which is a known root cause of timeout problems?',
        a: 'Log verbosity',
        b: 'Code comments',
        c: 'Missing timeouts',
        e: 'Large payloads',
        mmr: 200,
        tags: ['Integration Failures', 'Timeouts'],
        explanation: 'The root causes found in 11 cloud server systems were misused timeouts, missing timeouts, incorrect timeout handling, unnecessary timeouts and clock drift. A call with no timeout at all is one of them.'
    },
    {
        setup: 'You tune retries for a flaky dependency. You raise the initial backoff and the maximum retries.',
        question: 'How do response time and total execution time move?',
        a: 'Both drop',
        b: 'Both rise',
        c: 'Opposite directions',
        e: 'Both unchanged',
        mmr: 200,
        tags: ['Integration Failures', 'Retries'],
        explanation: 'In a controlled experiment over 125 configurations, larger retry parameters reduced response time but increased execution time, and the effect grew as the failure rate grew. The experiment covered two libraries.'
    },
];
exports.default = midQuestions;
