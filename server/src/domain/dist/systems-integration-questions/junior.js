"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const juniorQuestions = [
    {
        setup: 'You start work on a customer integration with an API that you have never used before.',
        question: 'What do developers rank as the worst learning obstacle?',
        a: 'Slow tooling',
        b: 'Language syntax',
        c: 'Poor documentation',
        e: 'Network access',
        mmr: 100,
        tags: ['Provider APIs & Documentation', 'API Learning'],
        explanation: 'Field studies of over 440 Microsoft developers and a survey of 323 developers found that the most severe obstacles to learning a new API concern its documentation and other learning resources. Tools and language features ranked lower.'
    },
    {
        setup: 'A teammate says the vendor API docs are complete, so the integration will behave as they describe.',
        question: 'What obstacle do developers report that this belief ignores?',
        a: 'Slow responses',
        b: 'Too many endpoints',
        c: 'Undocumented behavior',
        e: 'Strict rate limits',
        mmr: 100,
        tags: ['Provider APIs & Documentation', 'Hidden Behavior'],
        explanation: 'Developers at Microsoft named API behavior that the documentation does not explain as a distinct obstacle. Other surveys found ambiguity, gaps and errors in API documentation. Treat the documentation of a system you do not own as a claim to test, not as an exact account of how it behaves.'
    },
    {
        setup: 'A payment provider studied 2.43 million error responses from the clients that call its API.',
        question: 'Where did most of the integration faults come from?',
        a: 'Provider outages',
        b: 'Network loss',
        c: 'Bad request data',
        e: 'Server bugs',
        mmr: 100,
        tags: ['Integration Failures', 'Error Recovery'],
        explanation: 'Most integration faults traced to invalid or missing request data that the consumer sent. Consumers also named missing guidance on how to recover from errors as a main challenge. The study covers one payment provider only.'
    },
    {
        setup: 'Researchers sorted the questions that developers post when they build on third-party web services.',
        question: 'Which topic ranks among the most asked about?',
        a: 'Pagination',
        b: 'Localization',
        c: 'Authorization',
        e: 'Compression',
        mmr: 100,
        tags: ['Provider APIs & Documentation', 'Authorization'],
        explanation: 'Studies of Stack Overflow posts found authorization to be one of the main topics of questions about web services, and authorization errors one of the issue types that web API users meet. Budget time for credentials and permissions.'
    },
    {
        setup: 'Your pipeline loads records from a customer system, and some rows fail to process.',
        question: 'What is the leading root cause of data pipeline issues?',
        a: 'Disk space',
        b: 'Duplicate keys',
        c: 'Wrong data types',
        e: 'Slow queries',
        mmr: 100,
        tags: ['Standards & Data Exchange', 'Pipeline Faults'],
        explanation: 'A study of GitHub projects and Stack Overflow posts found incorrect data types to be the leading root cause of data issues in pipelines, at 33 percent. Data integration and ingestion was the most frequent topic of developer questions, at 47 percent.'
    },
    {
        setup: 'A call from your service to a customer system times out deep inside a server process.',
        question: 'How often do timeout bugs produce no error message?',
        a: 'Almost never',
        b: 'About 10 percent',
        c: 'About 60 percent',
        e: 'Every time',
        mmr: 100,
        tags: ['Integration Failures', 'Timeouts'],
        explanation: 'In 11 open-source cloud server systems, 60 percent of timeout bugs produced no error message, and 12 percent produced a misleading one. Do not expect a timeout to announce itself in the logs.'
    },
    {
        setup: 'A teammate wants retry logic on every call to the customer API, because retries are simple to add.',
        question: 'What did a study of real retry issues find?',
        a: 'Rarely buggy',
        b: 'Never needed',
        c: 'Often defective',
        e: 'Always safe',
        mmr: 100,
        tags: ['Integration Failures', 'Retries'],
        explanation: 'A study of retry issues in large systems found retry logic difficult to implement and test, and its ad hoc versions carried real defects. More retries also do not always make an integration more reliable, because retries can add load to a dependency that is already failing.'
    },
    {
        setup: 'Your integration uses a Java library, and you upgrade it from version 2.3 to 2.4.',
        question: 'How many client-breaking changes arrive in non-major updates?',
        a: 'Almost none',
        b: 'All of them',
        c: 'Almost half',
        e: 'About 5 percent',
        mmr: 100,
        tags: ['Provider APIs & Documentation', 'Versioning'],
        explanation: 'For Maven clients, almost half of the breaking changes that hit clients arrived in minor or patch updates, and so did most behavioral breaks that failed client tests. A version number that follows semantic versioning does not guarantee a safe upgrade. The data covers Java and Maven only.'
    },
    {
        setup: 'A national survey asked web API consumers which problems they rate most critical.',
        question: 'Which pair of problems topped their list?',
        a: 'Cost and licensing',
        b: 'Speed and uptime',
        c: 'Changes and docs',
        e: 'Format and size',
        mmr: 100,
        tags: ['Provider APIs & Documentation', 'Consumer Problems'],
        explanation: 'Consumers rated changes from API evolution and documentation that is missing or poor as the most critical problems. A case study of evolving web APIs reports the same pair.'
    },
    {
        setup: 'Researchers read 92,471 forum and Stack Overflow discussions about 32 web APIs.',
        question: 'How many topics covered half the questions per API?',
        a: 'About fifty',
        b: 'About twenty',
        c: 'About five',
        e: 'About two hundred',
        mmr: 100,
        tags: ['Provider APIs & Documentation', 'Developer Questions'],
        explanation: 'About five dominant topics covered at least half of the questions that client developers asked about each web API. A short list of known trouble spots covers most of the work.'
    },
];
exports.default = juniorQuestions;
