"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const staffQuestions = [
    {
        question: 'When is CQRS (Command Query Responsibility Segregation) the right architectural choice?',
        a: 'Whenever you want to use a relational database for writes and NoSQL for reads',
        b: 'CQRS is always preferable to a traditional CRUD architecture',
        c: 'When read and write workloads have significantly different scaling, consistency, or modelling needs that cannot be served efficiently by a single data model',
        d: 'When queries and commands have divergent scalability or consistency requirements, making separate optimised models beneficial',
        e: 'CQRS is only useful when combined with event sourcing',
        f: 'When your team size exceeds 10 engineers working on the same service',
        mmr: 350,
        tags: ['Distributed Systems', 'Database Selection']
    },
    {
        question: 'What is the fundamental difference between at-least-once and exactly-once delivery in messaging systems?',
        a: 'At-least-once delivery is always preferable because it guarantees no message loss',
        b: 'Exactly-once delivery is achievable without any coordination overhead in distributed systems',
        c: 'At-least-once delivery may deliver duplicates that consumers must handle idempotently; exactly-once delivery prevents duplicates but requires coordination overhead and is harder to implement',
        d: 'At-least-once may cause duplicate processing; exactly-once prevents it at the cost of broker-side deduplication state and transaction support',
        e: 'Exactly-once delivery is only available in Kafka and not in other messaging systems',
        f: 'At-least-once and exactly-once produce identical results if consumers are stateless',
        mmr: 350,
        tags: ['Messaging', 'Distributed Systems']
    },
    {
        question: 'What is a hot partition (or hot key) problem and how do you address it?',
        a: 'A hot partition occurs when a database node runs out of disk space',
        b: 'It is caused by using a weak hashing function for partition key selection',
        c: 'A hot partition is when a disproportionate share of traffic is routed to a single shard or node; it is addressed by adding randomness to the partition key, caching, or splitting the partition',
        d: 'When one shard receives significantly more load than others; mitigations include key salting, caching hot keys, or adaptive repartitioning',
        e: 'Hot partitions only occur in write-heavy workloads and not in read-heavy systems',
        f: 'Hot partitions are solved by switching from consistent hashing to range-based partitioning',
        mmr: 350,
        tags: ['Scalability', 'Database Selection', 'Distributed Systems']
    },
    {
        question: 'When is event sourcing the right architectural choice?',
        a: 'Event sourcing is a best practice for all new systems regardless of domain',
        b: 'Event sourcing is required whenever you use a message queue',
        c: 'Event sourcing is appropriate when you need a full audit trail, temporal queries, or the ability to replay history to reconstruct state or build new projections',
        d: 'When auditability, temporal debugging, or deriving multiple views from the same history justifies the query complexity and storage overhead',
        e: 'Event sourcing is only appropriate for financial systems requiring regulatory compliance',
        f: 'Event sourcing eliminates the need for a separate read model',
        mmr: 350,
        tags: ['Distributed Systems', 'Database Selection']
    },
    {
        question: 'What is the two-phase commit (2PC) protocol and what is its primary weakness?',
        a: 'Two-phase commit guarantees availability during network partitions',
        b: 'Two-phase commit is a pattern for rolling back single-node database transactions',
        c: 'Two-phase commit is a distributed protocol where a coordinator asks all participants to prepare, then commits only if all agree; its weakness is that the coordinator is a single point of failure that can leave participants blocked',
        d: 'A distributed transaction protocol with a prepare phase and commit phase; if the coordinator fails after prepare, participants are stuck holding locks until the coordinator recovers',
        e: '2PC is stateless and handles network partitions without any blocking',
        f: '2PC is the recommended approach for all distributed transactions in microservices',
        mmr: 350,
        tags: ['Distributed Systems', 'Database Selection']
    },
    {
        question: 'What is the difference between read replicas and leader-follower failover?',
        a: 'Read replicas can also accept write traffic if the primary is unavailable',
        b: 'Leader-follower failover requires synchronous replication to function correctly',
        c: 'Read replicas serve read traffic to reduce primary load but cannot become writable; leader-follower failover promotes a replica to primary when the leader fails to restore write availability',
        d: 'Read replicas offload reads; failover is the process of promoting a replica to primary when the leader becomes unavailable',
        e: 'Leader-follower replication guarantees zero data loss during failover',
        f: 'Read replicas are only available in cloud-managed database services',
        mmr: 350,
        tags: ['Database Selection', 'Scalability']
    },
    {
        question: 'What is back-pressure in a streaming or event-driven system and why does it matter?',
        a: 'Back-pressure is a TCP mechanism for preventing packet loss on lossy networks',
        b: 'Back-pressure causes producers to fail if the consumer queue is full',
        c: 'Back-pressure is a flow-control mechanism where a slower consumer signals upstream producers to slow down, preventing unbounded buffer growth and system overload',
        d: 'A signal from a consumer to its upstream that it cannot keep up, allowing producers to throttle, buffer, or drop work rather than overwhelming the consumer',
        e: 'Back-pressure only applies to real-time video streaming systems',
        f: 'Back-pressure is automatically handled by all message queue implementations',
        mmr: 350,
        tags: ['Messaging', 'Scalability']
    },
    {
        question: 'What is the difference between a service mesh and an API gateway?',
        a: 'A service mesh is only used for east-west traffic in Kubernetes environments',
        b: 'An API gateway and service mesh provide identical functionality and are interchangeable',
        c: 'An API gateway manages north-south traffic from external clients to services; a service mesh manages east-west service-to-service communication, providing observability, mTLS, and traffic policies',
        d: 'The API gateway handles external ingress; the service mesh handles internal inter-service traffic with per-request observability and security',
        e: 'A service mesh replaces the need for an API gateway in microservices architectures',
        f: 'An API gateway requires a service mesh to function in production environments',
        mmr: 350,
        tags: ['Microservices', 'API Design']
    },
    {
        question: 'What is the trade-off between database normalisation and denormalisation?',
        a: 'Denormalisation always leads to data inconsistency and should be avoided',
        b: 'Normalisation eliminates all write anomalies and is always the correct choice',
        c: 'Normalisation reduces data redundancy and prevents update anomalies at the cost of join-heavy reads; denormalisation improves read performance by duplicating data, trading write complexity and storage for query speed',
        d: 'Normalise to reduce duplication and simplify writes; denormalise to pre-compute or co-locate data for faster reads, accepting that updates must maintain multiple copies',
        e: 'Denormalisation is only appropriate for OLAP workloads, not OLTP',
        f: 'Normalisation and denormalisation only matter for relational databases',
        mmr: 350,
        tags: ['Database Selection']
    },
    {
        question: 'How does a distributed cache handle cache invalidation across multiple nodes?',
        a: 'Distributed caches automatically detect when source data changes via change data capture',
        b: 'Cache invalidation is not needed in distributed caches because TTLs handle all staleness',
        c: 'Distributed caches use TTL expiry, explicit invalidation on write, or event-driven invalidation via change streams; each strategy trades consistency for complexity or latency',
        d: 'Common strategies: TTL-based expiry (simple, may serve stale data), write-through invalidation (consistent but adds write latency), and pub/sub change events (decoupled but operationally complex)',
        e: 'Distributed caches always use write-through invalidation for consistency guarantees',
        f: 'Cache invalidation in distributed systems is solved by using consistent hashing for key placement',
        mmr: 350,
        tags: ['Caching', 'Distributed Systems']
    }
];
exports.default = staffQuestions;
