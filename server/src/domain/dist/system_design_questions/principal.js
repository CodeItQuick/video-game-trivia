"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const principalQuestions = [
    {
        question: 'What is the difference between optimistic and pessimistic locking?',
        a: 'Optimistic locking is always faster because it never blocks reads',
        b: 'Pessimistic locking prevents all concurrent writes regardless of conflict likelihood',
        c: 'Optimistic locking assumes no conflict and validates at commit; pessimistic locking acquires a lock upfront to prevent concurrent access',
        d: 'Optimistic locking checks for conflicts at write time; pessimistic locking locks the record before reading it',
        e: 'Pessimistic locking is only used in NoSQL databases',
        f: 'Optimistic locking uses two-phase commit; pessimistic locking uses timestamps',
        mmr: 300,
        tags: ['Database Selection', 'Distributed Systems']
    },
    {
        question: 'What problem does consistent hashing solve in distributed systems?',
        a: 'It ensures all nodes hold identical copies of the data',
        b: 'It prevents hash collisions in distributed hash tables',
        c: 'It minimises key remapping when nodes are added or removed from a distributed cache or database cluster',
        d: 'It ensures only the keys affected by topology changes need to be moved when cluster membership changes',
        e: 'It guarantees that every node receives the same number of keys at all times',
        f: 'It provides strong consistency guarantees for distributed key-value stores',
        mmr: 300,
        tags: ['Distributed Systems', 'Scalability']
    },
    {
        question: 'What is the main trade-off between SQL and NoSQL databases?',
        a: 'SQL databases cannot scale horizontally under any circumstances',
        b: 'NoSQL databases are always faster than SQL databases for all workloads',
        c: 'SQL databases provide strong consistency and rich querying at the cost of rigid schema and harder horizontal scaling; NoSQL trades some of that for flexibility and scale',
        d: 'SQL gives ACID guarantees and relational queries; NoSQL gives flexible schemas and easier horizontal partitioning at the cost of weaker consistency models',
        e: 'NoSQL databases do not support any form of transactions',
        f: 'SQL databases are only suitable for OLTP, not analytical workloads',
        mmr: 300,
        tags: ['Database Selection']
    },
    {
        question: 'What is the difference between write-through and write-behind (write-back) caching?',
        a: 'Write-through is faster because it writes only to cache, not to the database',
        b: 'Write-behind is safer because it immediately persists data to the database',
        c: 'Write-through writes to the cache and the database synchronously; write-behind writes to the cache immediately and flushes to the database asynchronously',
        d: 'Write-through ensures data is always persisted on write; write-behind batches database writes for higher throughput at the risk of data loss on cache failure',
        e: 'Write-behind is only suitable for read-heavy workloads',
        f: 'Write-through and write-behind produce identical consistency guarantees',
        mmr: 300,
        tags: ['Caching', 'Database Selection']
    },
    {
        question: 'What is the circuit breaker pattern and when do you use it?',
        a: 'A pattern to prevent too many concurrent threads from accessing a shared resource',
        b: 'A retry strategy that exponentially increases wait time between retries',
        c: 'A pattern that detects repeated failures to a downstream service and stops calling it temporarily, allowing it to recover',
        d: 'A resilience pattern that opens to prevent cascading failures when a downstream dependency is unhealthy',
        e: 'A deployment pattern for rolling back failed releases automatically',
        f: 'A pattern for routing traffic away from overloaded database shards',
        mmr: 300,
        tags: ['Microservices', 'Distributed Systems']
    },
    {
        question: 'What does eventual consistency mean in a distributed system?',
        a: 'The system guarantees that all writes are immediately visible to all nodes',
        b: 'The system will eventually fail if consistency is not maintained',
        c: 'Given no new updates, all replicas will eventually converge to the same value, but reads may temporarily return stale data',
        d: 'Reads may see different values across nodes temporarily, but the system converges if writes stop',
        e: 'Eventual consistency and strong consistency are equivalent with enough replication',
        f: 'Eventual consistency only applies to key-value stores, not document databases',
        mmr: 300,
        tags: ['Distributed Systems', 'Database Selection']
    },
    {
        question: 'What are the primary trade-offs between microservices and a monolith?',
        a: 'Microservices are always faster than monoliths because of independent deployability',
        b: 'Monoliths cannot be scaled horizontally under any circumstances',
        c: 'Microservices enable independent deployability and scaling per service but introduce distributed systems complexity; monoliths are simpler operationally but harder to scale and change at large team sizes',
        d: 'Microservices reduce coupling and allow teams to deploy independently, but add network overhead, operational complexity, and require careful data ownership boundaries',
        e: 'A monolith is always the right starting point for any new system',
        f: 'Microservices eliminate the need for a shared database by design',
        mmr: 300,
        tags: ['Microservices', 'Distributed Systems']
    },
    {
        question: 'What is the role of an API gateway in a microservices architecture?',
        a: 'It replaces all service-to-service communication with a centralised bus',
        b: 'It provides a persistent database connection pool shared across services',
        c: 'It acts as a single entry point for external clients, handling routing, authentication, rate limiting, and protocol translation',
        d: 'It aggregates requests from clients and routes them to the correct downstream services, offloading cross-cutting concerns like auth and throttling',
        e: 'An API gateway is only needed when using GraphQL as the client protocol',
        f: 'It provides synchronous communication between all internal microservices',
        mmr: 300,
        tags: ['API Design', 'Microservices']
    },
    {
        question: 'What is the publish-subscribe (pub/sub) pattern and how does it differ from direct messaging?',
        a: 'Pub/sub requires the publisher to know each subscriber\'s address',
        b: 'Pub/sub is a synchronous communication pattern; direct messaging is asynchronous',
        c: 'In pub/sub, publishers emit events to a topic without knowing who receives them; subscribers receive only events from topics they are subscribed to, decoupling producers from consumers',
        d: 'Pub/sub decouples producers from consumers through a broker; direct messaging couples sender and receiver together',
        e: 'Pub/sub guarantees exactly-once delivery; direct messaging does not',
        f: 'Pub/sub is only used for real-time streaming and cannot handle batch workloads',
        mmr: 300,
        tags: ['Messaging', 'Microservices']
    },
    {
        question: 'What is the saga pattern and what problem does it address?',
        a: 'A pattern for coordinating read queries across multiple database shards',
        b: 'A retry pattern that chains failed operations until one succeeds',
        c: 'A way to manage long-running distributed transactions as a sequence of local transactions with compensating actions on failure, avoiding the need for two-phase commit',
        d: 'A distributed transaction pattern where each service executes a local transaction and publishes an event; compensating transactions undo work if a later step fails',
        e: 'The saga pattern requires a centralised coordinator to function correctly',
        f: 'Sagas guarantee ACID properties across distributed services',
        mmr: 300,
        tags: ['Microservices', 'Distributed Systems', 'Database Selection']
    }
];
exports.default = principalQuestions;
