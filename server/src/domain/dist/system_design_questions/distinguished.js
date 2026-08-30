"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const distinguishedQuestions = [
    {
        setup: 'Your architecture doc says the system gives up availability, because CAP forces the choice.',
        question: 'What does explicit partition handling allow?',
        a: 'Strict binary choice',
        b: 'Availability only',
        c: 'Partial trade-offs',
        d: 'Consistency only',
        e: 'Nothing additional',
        f: 'Partition immunity',
        mmr: 400,
        tags: ['Distributed Systems', 'Consistency'],
        explanation: 'Brewer\'s own revisit of the theorem argues that a designer who detects partitions, enters an explicit ' +
            'partition mode, and runs a recovery process afterwards can optimise consistency and availability together, ' +
            'achieving some trade-off of all three rather than surrendering one. The binary reading treats a design ' +
            'constraint as a design decision, and it forecloses the mode where most of the useful engineering happens.'
    },
    {
        setup: 'You cite the CAP theorem in a design review as settled formal ground.',
        question: 'What do critics of CAP argue?',
        a: 'Proof is wrong',
        b: 'Scope is narrow',
        c: 'Definitions are ambiguous',
        d: 'Authors retracted it',
        e: 'Hardware invalidates it',
        f: 'Cloud supersedes it',
        mmr: 400,
        tags: ['Distributed Systems', 'Consistency'],
        explanation: 'The critique is not that the theorem is false within its model. It is that the definitions of ' +
            'consistency, availability and partition tolerance are used inconsistently, that the formalisation has ' +
            'problems, and that the common inference from CAP to "eventually consistent systems are more available" needs ' +
            'more careful reasoning than it usually gets. That casts doubt on CAP as a practical reasoning tool, not as mathematics.'
    },
    {
        setup: 'A specific read-heavy workload runs on a replicated store. You switch it to strong consistency.',
        question: 'What is the worst reported cost?',
        a: 'About one fifth',
        b: 'About one third',
        c: 'Nearly all throughput',
        d: 'About one half',
        e: 'About one tenth',
        f: 'About two thirds',
        mmr: 400,
        tags: ['Consistency', 'Distributed Systems'],
        explanation: 'Benchmarking consistency levels across cloud-distributed stores, the number of operations per second ' +
            'fell by as much as 95 percent for specific workloads, and enforcing strong consistency in one store produced ' +
            'execution times more than twenty times slower. The ten-to-twenty-five percent figure is the typical case, not ' +
            'the bound. Which workload you run decides which end of that range you land on.'
    },
    {
        setup: 'You need strong consistency and your latency budget is already tight.',
        question: 'What reduces the cost most?',
        a: 'More replicas',
        b: 'Faster hardware',
        c: 'Paired read-write settings',
        d: 'Bigger page cache',
        e: 'Fewer indexes',
        f: 'Larger batches',
        mmr: 400,
        tags: ['Consistency', 'Database Selection'],
        explanation: 'Strong consistency is a property of the read and write quorums together, so tuning them as a pair ' +
            'rather than separately minimises delay while still guaranteeing it. The best setting depends on the ratio of ' +
            'reads to writes in the actual workload. The cost of strong consistency is therefore partly a configuration ' +
            'choice rather than a fixed price, which is the part most teams leave on the table.'
    },
    {
        setup: 'You track one enterprise system across forty-eight client firms for ten years.',
        question: 'What does accumulated debt affect?',
        a: 'Delivery velocity',
        b: 'Team morale',
        c: 'System reliability',
        d: 'Licensing cost',
        e: 'Nothing measurable',
        f: 'Onboarding time',
        mmr: 400,
        tags: ['Architecture Decisions', 'Maintainability'],
        explanation: 'A competing-risks analysis over a ten-year lifecycle established that technical debt decreases the ' +
            'reliability of enterprise systems, separating client-introduced errors from vendor platform errors to do it. ' +
            'Debt is usually argued as a velocity cost, which is the easier case to make internally. The reliability cost is ' +
            'the one that reaches the business, and it is the one this study puts numbers against.'
    },
    {
        setup: 'You can spend the maintenance budget on modular cleanup or on architectural restructuring.',
        question: 'What does modular maintenance shift?',
        a: 'Nothing measurable',
        b: 'Cost to schedule',
        c: 'Risk to platform',
        d: 'Risk to clients',
        e: 'Work to vendors',
        f: 'Blame to teams',
        mmr: 400,
        tags: ['Architecture Decisions', 'Maintainability'],
        explanation: 'Modular maintenance was about 53 percent more effective than architectural maintenance at reducing ' +
            'failures caused by client errors, and it increased the chance of failure from vendor platform errors by about ' +
            '83 percent more than architectural maintenance did. It does not remove risk; it moves it from the part you ' +
            'control to the part you do not. Which trade is right depends on where your failures actually originate.'
    },
    {
        setup: 'You are starting a microservice programme and debating what to build first.',
        question: 'What did successful teams build first?',
        a: 'Service boundaries',
        b: 'Domain models',
        c: 'Shared infrastructure',
        d: 'API contracts',
        e: 'Deployment scripts',
        f: 'Monitoring dashboards',
        mmr: 400,
        tags: ['Microservices', 'Architecture Decisions'],
        explanation: 'Teams running microservices commercially for at least two years named robust and shared ' +
            'infrastructural support, established early in development, as one of the main factors behind their success. ' +
            'Not a decomposition rule, not a boundary heuristic. The decomposition arguments get the attention because they ' +
            'are the interesting part, and the teams who have done this credit the boring part instead.'
    },
    {
        setup: 'A colleague cites thirty-six studies reporting that Domain-Driven Design improves systems.',
        question: 'What limits that evidence?',
        a: 'Conflicting outcomes',
        b: 'Narrow domains',
        c: 'Missing evaluations',
        d: 'Small samples',
        e: 'Vendor funding',
        f: 'Old publications',
        mmr: 400,
        tags: ['Architecture Decisions', 'Microservices'],
        explanation: 'The systematic review reports Domain-Driven Design as effective and widely applied to microservice ' +
            'decomposition, and also reports that a number of the studies making that claim carried no empirical evaluation ' +
            'at all. Reported effectiveness and demonstrated effectiveness are different quantities. The reviewers ' +
            'explicitly call for more empirical work, which is a fair summary of where this sits.'
    },
    {
        setup: 'You look for controlled experiments comparing architecture evaluation methods.',
        question: 'What dominates the literature instead?',
        a: 'Controlled experiments',
        b: 'Meta-analyses',
        c: 'Case studies',
        d: 'Simulations',
        e: 'Opinion surveys',
        f: 'Formal proofs',
        mmr: 400,
        tags: ['Architecture Decisions', 'Maintainability'],
        explanation: 'Across 247 primary studies, roughly three fifths of the empirical work in software architecture uses ' +
            'the case study method, with experiments at about a fifth and experience reports at about a seventh. ' +
            'Architecture evaluation is one of the more mature sub-areas by volume, and it is still mostly observational. ' +
            'That bounds how strongly any claim about an architectural method can be stated.'
    },
    {
        setup: 'Your microservice system was designed for loose coupling and low technical debt.',
        question: 'What do case studies observe?',
        a: 'Debt stays low',
        b: 'Debt falls steadily',
        c: 'Rapid debt cycles',
        d: 'Debt never appears',
        e: 'Debt grows slowly',
        f: 'Debt moves outward',
        mmr: 400,
        tags: ['Microservices', 'Maintainability'],
        explanation: 'A study of a system with more than a hundred microservices found them cycling quickly through ' +
            'accumulating debt and resolving it, a pattern the authors call the microservice architecture technical debt ' +
            'gamble. Maintainability and evolvability are the qualities the style promises and also the ones most exposed ' +
            'to debt, because a small service is cheap to compromise and the compromises are numerous.'
    }
];
exports.default = distinguishedQuestions;
