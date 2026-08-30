"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalQuestions = [
    {
        setup: 'Both versions are replicated and scaled out across several instances each.',
        question: 'Which uses resources more efficiently?',
        a: 'The monolith',
        b: 'Both equally',
        c: 'The microservices',
        d: 'Neither scales',
        e: 'Depends on cache',
        f: 'Depends on region',
        mmr: 300,
        tags: ['Microservices', 'Scalability'],
        explanation: 'Once the workload is replicated, the microservice version used memory more efficiently, exploited CPU ' +
            'better, and reached its optimal performance with fewer replicas than the monolith needed. This is the opposite ' +
            'of the unreplicated result, where the monolith wins outright. Replication state decides the answer, so any ' +
            'comparison that does not state it is not answerable from the evidence.'
    },
    {
        setup: 'You replicate every microservice and response times still plateau under load.',
        question: 'What is the likely bottleneck?',
        a: 'The database',
        b: 'The network',
        c: 'The API gateway',
        d: 'The load balancer',
        e: 'The service mesh',
        f: 'The message queue',
        mmr: 300,
        tags: ['Microservices', 'API Design'],
        explanation: 'A replicated microservice deployment hits a ceiling when the routing tier is left as a single ' +
            'instance, and its response times fall behind even a replicated monolith at that point. Replicating the gateway ' +
            'lifts the ceiling. It is an easy component to overlook precisely because it holds no business logic, which is ' +
            'also why nobody thinks to scale it.'
    },
    {
        setup: 'Your network is healthy with no partitions. A colleague says consistency costs nothing now.',
        question: 'What still trades against consistency?',
        a: 'Nothing at all',
        b: 'Storage cost',
        c: 'Request latency',
        d: 'Partition tolerance',
        e: 'Schema flexibility',
        f: 'Backup frequency',
        mmr: 300,
        tags: ['Consistency', 'Distributed Systems'],
        explanation: 'Strong consistency requires replicas to coordinate, and coordination takes time whether or not anything ' +
            'is broken. This is the trade-off PACELC adds to CAP: else, when the system is running normally, the choice is ' +
            'between latency and consistency. Reading CAP as the whole story leads designers to assume normal operation is ' +
            'unconstrained, which is the misapplication its own authors have written about.'
    },
    {
        setup: 'You are choosing one consistency level for your whole application before writing any code.',
        question: 'What do production systems do?',
        a: 'Global levels',
        b: 'Vendor default levels',
        c: 'Per-operation levels',
        d: 'Strongest levels',
        e: 'Weakest levels',
        f: 'Per-region levels',
        mmr: 300,
        tags: ['Consistency', 'Database Selection'],
        explanation: 'Real applications select consistency per operation, because the requirement genuinely differs between ' +
            'writing a payment and rendering a feed. Databases expose this deliberately, and the documented case studies use ' +
            'several levels inside one deployment. Picking a single system-wide level means paying the strongest ' +
            'requirement\'s cost on every operation, or accepting the weakest guarantee on the operations that needed more.'
    },
    {
        setup: 'Strong consistency costs you a fifth of throughput in one region. You go multi-region.',
        question: 'What happens to the cost?',
        a: 'Stays about equal',
        b: 'Falls slightly',
        c: 'Rises severalfold',
        d: 'Falls sharply',
        e: 'Rises slightly',
        f: 'Becomes unmeasurable',
        mmr: 300,
        tags: ['Consistency', 'Distributed Systems'],
        explanation: 'The same cluster split across regions showed read and write latency rising by several hundred percent ' +
            'under strong consistency, against roughly a fifth of throughput when the replicas sat together. Coordination ' +
            'has to cross the physical distance between replicas, and no configuration removes that. Where the replicas are ' +
            'placed moves the cost far more than which consistency level is selected.'
    },
    {
        setup: 'Your microservices are loosely coupled, so a teammate says architectural debt is not a concern.',
        question: 'What debt do practitioners report most?',
        a: 'Duplicated logic',
        b: 'Missing tests',
        c: 'Shared databases',
        d: 'Verbose logging',
        e: 'Stale documentation',
        f: 'Manual deployment',
        mmr: 300,
        tags: ['Microservices', 'Data Management'],
        explanation: 'Interviews across seven large companies put shared databases and poor API design at the top of the ' +
            'architectural debts found in microservice systems. Both create coupling between the teams the architecture was ' +
            'meant to decouple: a schema change breaks services, and a badly shaped API forces every consumer to move ' +
            'together. Loose coupling is a property of the design, not a property the deployment inherits automatically.'
    },
    {
        setup: 'You run the microservice version and the monolith side by side, neither replicated.',
        question: 'Which consumes more CPU and energy?',
        a: 'The monolith',
        b: 'Both equally',
        c: 'The microservices',
        d: 'Neither measurably',
        e: 'Depends on language',
        f: 'Depends on hardware',
        mmr: 300,
        tags: ['Microservices', 'Scalability'],
        explanation: 'Unreplicated, the microservice version consumed more CPU and more energy than the monolith, because the ' +
            'same work now crosses process and network boundaries. Scaled up, that reverses and the microservice version ' +
            'becomes the more efficient of the two. The direction of this answer flips with replication, exactly as the ' +
            'performance comparison does, which is why the deployment shape has to be part of the question.'
    },
    {
        setup: 'Standard advice says split services along business capabilities, so your team plans that.',
        question: 'How do mature teams actually split?',
        a: 'By business capability',
        b: 'By team ownership',
        c: 'By resource consumption',
        d: 'By data volume',
        e: 'By release cadence',
        f: 'By language choice',
        mmr: 300,
        tags: ['Microservices', 'Architecture Decisions'],
        explanation: 'Interviews with teams running microservices commercially for at least two years found them deviating ' +
            'from the standard advice on purpose, cutting services by resource consumption and intended deployment ' +
            'infrastructure instead. Business capability is where the boundary discussion starts and not always where it ' +
            'lands. The same teams credited early shared infrastructure, rather than any decomposition rule, for their success.'
    },
    {
        setup: 'You budget a microservice migration as a refactoring project with a fixed technical scope.',
        question: 'What does that budget miss?',
        a: 'Testing effort',
        b: 'Licence costs',
        c: 'Organisational change',
        d: 'Hardware capacity',
        e: 'Documentation work',
        f: 'Training days',
        mmr: 300,
        tags: ['Microservices', 'Architecture Decisions'],
        explanation: 'Studies of real migrations describe a long-running change to how the organisation works, not a bounded ' +
            'refactoring. A large share of the effort goes into supporting infrastructure and into changing the paradigm the ' +
            'team develops under, and the architectural work itself is iterative across both business and technical ' +
            'understanding. Budgeting only the code change budgets the smaller half.'
    },
    {
        setup: 'You look for a standard benchmark to judge whether your decomposition was any good.',
        question: 'What does the literature offer?',
        a: 'Three main standards',
        b: 'One dominant standard',
        c: 'No agreed standard',
        d: 'A vendor standard',
        e: 'An ISO standard',
        f: 'Two competing standards',
        mmr: 300,
        tags: ['Microservices', 'Architecture Decisions'],
        explanation: 'Systematic reviews of decomposition research report that standardised metrics, datasets and baselines ' +
            'have not been established, and that tool support is thin. There is no accepted way to say one decomposition is ' +
            'better than another. That is worth knowing before quoting any tool\'s quality score, and it means the ' +
            'justification for a particular split has to be made on your own terms rather than borrowed.'
    }
];
exports.default = principalQuestions;
