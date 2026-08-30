"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const architectQuestions = [
    {
        setup: 'A colleague says your design must sacrifice one of consistency, availability or partition tolerance.',
        question: 'When does CAP actually constrain you?',
        a: 'At all times',
        b: 'At peak traffic',
        c: 'During a partition',
        d: 'At design time',
        e: 'Only when replicated',
        f: 'Never in practice',
        mmr: 250,
        tags: ['Distributed Systems', 'Consistency'],
        explanation: 'CAP describes what happens when the network splits. It says nothing about what a system may do while ' +
            'the network is healthy, and reading it as a permanent three-way choice is the misapplication its own authors ' +
            'have written about. Brewer\'s later work goes further: by detecting partitions and handling them explicitly, a ' +
            'designer can trade off all three properties rather than surrendering one outright.'
    },
    {
        setup: 'Your web app needs more capacity. It serves a few hundred concurrent users on one server.',
        question: 'Which scaling approach costs less?',
        a: 'A second server',
        b: 'A read cache',
        c: 'A bigger server',
        d: 'A message queue',
        e: 'A service split',
        f: 'An edge cache',
        mmr: 250,
        tags: ['Scalability', 'Architecture Decisions'],
        explanation: 'Controlled experiments across three cloud deployment environments found vertical scaling more ' +
            'cost-effective than horizontal scaling for applications without very large concurrent user counts. Scaling out ' +
            'is the reflex answer and it is the expensive one at this size. The advice to scale horizontally comes from ' +
            'organisations operating at a scale where a single machine genuinely will not do, which is not most systems.'
    },
    {
        setup: 'One machine, no replication. You compare a monolith against the same app split into microservices.',
        question: 'Which performs better there?',
        a: 'The microservices',
        b: 'Both equally',
        c: 'The monolith',
        d: 'Depends on language',
        e: 'Depends on framework',
        f: 'Depends on database',
        mmr: 250,
        tags: ['Microservices', 'Scalability'],
        explanation: 'On a single machine with nothing replicated, the monolith outperformed its microservice counterpart, ' +
            'and the implementation language made no noticeable difference to that result. The replication state is the ' +
            'whole question: once both versions are replicated and scaled out, the microservice version uses memory and CPU ' +
            'more efficiently and reaches its best performance with fewer replicas. Neither result holds without the other stated.'
    },
    {
        setup: 'Your single-region cluster switches from eventual to strong consistency for every read and write.',
        question: 'How much throughput does that cost?',
        a: 'Under one percent',
        b: 'About one twentieth',
        c: 'About one fifth',
        d: 'About one half',
        e: 'About one third',
        f: 'Nearly all',
        mmr: 250,
        tags: ['Consistency', 'Database Selection'],
        explanation: 'Benchmarks of replicated stores in a single region put the cost of strong consistency at roughly ten to ' +
            'twenty-five percent of throughput. That is the cheap case. Specific workloads have shown reductions up to ' +
            'ninety-five percent, and spreading the same cluster across regions produced latency increases of several ' +
            'hundred percent. Where the replicas sit matters more than which consistency level is selected.'
    },
    {
        setup: 'You add instances to a scaled-out service and watch response time as the instance count rises.',
        question: 'What happens past a certain count?',
        a: 'Gains flatten out',
        b: 'Gains keep growing',
        c: 'Performance degrades',
        d: 'Cost falls sharply',
        e: 'Latency halves again',
        f: 'Errors disappear',
        mmr: 250,
        tags: ['Scalability', 'Distributed Systems'],
        explanation: 'Beyond a certain number of instances the application got slower, not merely no faster. Coordination and ' +
            'communication overhead grows with the instance count and eventually outweighs the added capacity. Flattening ' +
            'returns would be the comfortable answer and it is not what the measurements show, which matters because it ' +
            'means there is a wrong number of instances to run, not just an unnecessary one.'
    },
    {
        setup: 'You survey teams who already migrated to microservices about why they did it.',
        question: 'What ranked highest?',
        a: 'Raw performance',
        b: 'Lower cost',
        c: 'Maintainability and scalability',
        d: 'Hiring appeal',
        e: 'Vendor support',
        f: 'Security posture',
        mmr: 250,
        tags: ['Microservices', 'Architecture Decisions'],
        explanation: 'Across several practitioner surveys, maintainability and scalability rank consistently at the top of ' +
            'the stated motivations, ahead of raw performance. Respondents expected the return on investment to take a long ' +
            'time and considered the reduced maintenance effort worth it anyway. Migrating for speed is arguing for a ' +
            'benefit the people who have done it do not put first.'
    },
    {
        setup: 'You measure maintenance cost per component across a codebase with twenty thousand components.',
        question: 'Which components cost most?',
        a: 'The newest',
        b: 'The largest',
        c: 'The tightly coupled',
        d: 'The oldest',
        e: 'The least tested',
        f: 'The most edited',
        mmr: 250,
        tags: ['Architecture Decisions', 'Maintainability'],
        explanation: 'Measuring coupling across two systems of similar size but very different shape, the tightly coupled ' +
            'core components cost significantly more to maintain than the loosely coupled peripheral ones, and the effect ' +
            'held across both designs. A small number of components generate a large share of total cost. Size correlates ' +
            'too, but coupling is the property that survives when size is controlled for.'
    },
    {
        setup: 'Three NoSQL products are benchmarked on the same workload and the same hardware.',
        question: 'How far apart was throughput?',
        a: 'Within ten percent',
        b: 'Within a quarter',
        c: 'Over tenfold',
        d: 'Within a half',
        e: 'About triple',
        f: 'About double',
        mmr: 250,
        tags: ['Database Selection', 'Distributed Systems'],
        explanation: 'A comparison for a large healthcare organisation measured throughput from about 225 to about 3,200 ' +
            'operations per second across three products on one workload, with read latency varying by a factor of five. ' +
            'The highest-throughput product also had the highest latency, so there is no single best choice. Product ' +
            'selection moves performance further than most tuning does, and it has to be tested against your own workload.'
    },
    {
        setup: 'A teammate says microservices let every team pick its own language and database.',
        question: 'What do industrial systems show?',
        a: 'Wide diversity',
        b: 'Growing diversity',
        c: 'Little diversity',
        d: 'Total uniformity',
        e: 'Diversity by domain',
        f: 'Diversity by size',
        mmr: 250,
        tags: ['Microservices', 'Architecture Decisions'],
        explanation: 'Interviews covering fourteen service-based systems found companies relying on well-established, shared ' +
            'technologies, without the technological diversity the style is usually sold on. Very few teams strictly ran what ' +
            'they built. Mature teams reported avoiding multiple languages deliberately, because it destroys the chance to ' +
            'reuse anything across services. The freedom is real and is mostly declined on purpose.'
    },
    {
        setup: 'You are planning a monolith decomposition and expect finding the service boundaries to be hardest.',
        question: 'What do practitioners report instead?',
        a: 'Boundary discovery',
        b: 'Team restructuring',
        c: 'Data and communication',
        d: 'Tool selection',
        e: 'Deployment scripting',
        f: 'Test coverage',
        mmr: 250,
        tags: ['Microservices', 'Data Management'],
        explanation: 'Reviews of migration cases put inter-service communication and database decomposition at the top of the ' +
            'difficulty list, while most of the published research concentrates on decomposing the monolith. Splitting the ' +
            'code is the part that gets the attention and the tooling; splitting the data is the part that hurts. Teams ' +
            'consistently report data consistency across services as the challenge that persists after migration.'
    }
];
exports.default = architectQuestions;
