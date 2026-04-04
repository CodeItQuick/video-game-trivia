"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const distinguishedQuestions = [
    {
        question: 'What is the core difference between the Paxos and Raft consensus algorithms?',
        a: 'Paxos is faster than Raft because it uses fewer message rounds',
        b: 'Raft cannot handle leader failures; Paxos can',
        c: 'Both achieve the same safety guarantees but Raft is designed around understandability with a strong leader and explicit log structure; Paxos is more flexible but notoriously difficult to implement correctly',
        d: 'Raft uses a strong leader that owns all log decisions making the protocol easier to reason about; Paxos is more general but its flexibility makes correct implementation significantly harder',
        e: 'Paxos is used for leader election; Raft is used for data replication only',
        f: 'Raft requires synchronous replication; Paxos supports asynchronous replication',
        mmr: 400,
        tags: ['Distributed Systems']
    },
    {
        question: 'How do you design a system for multi-region active-active writes with strong consistency requirements?',
        a: 'Use synchronous cross-region replication for all writes with zero tolerance for latency',
        b: 'Active-active strong consistency is not achievable due to the speed of light',
        c: 'Accept the latency cost of synchronous cross-region consensus (e.g. via Paxos/Raft across regions), or relax the consistency requirement by using CRDTs or accepting eventual consistency for specific data types',
        d: 'Either pay the latency cost of cross-region synchronous consensus, or redesign the data model to use conflict-free data types (CRDTs) or partition data so each region owns its subset',
        e: 'Active-active strong consistency is achievable using two-phase commit across regions',
        f: 'Use a global coordinator node in a neutral region to serialise all cross-region writes',
        mmr: 400,
        tags: ['Distributed Systems', 'Scalability']
    },
    {
        question: 'What is the difference between an LSM tree and a B-tree storage engine, and when would you choose each?',
        a: 'B-trees are always better for write-heavy workloads because they write in-place',
        b: 'LSM trees are only used in NoSQL databases; B-trees are only used in relational databases',
        c: 'LSM trees optimise write throughput by batching sequential disk writes but amplify reads and compaction overhead; B-trees optimise read performance with predictable page access but suffer higher write amplification for random writes',
        d: 'LSM trees convert random writes to sequential writes for high write throughput but require compaction and have read amplification; B-trees give faster point reads with lower read amplification but have higher write amplification for random insertions',
        e: 'LSM trees always outperform B-trees on SSDs because of sequential access patterns',
        f: 'B-trees guarantee O(1) reads; LSM trees have O(log n) reads in all cases',
        mmr: 400,
        tags: ['Database Selection']
    },
    {
        question: 'What is write amplification and why does it matter in storage systems?',
        a: 'Write amplification is when a write operation fails and must be retried multiple times',
        b: 'Write amplification is the latency added to writes when a write-through cache is used',
        c: 'Write amplification is the ratio of actual bytes written to storage versus the bytes in the original write; high write amplification increases SSD wear, reduces throughput, and shortens hardware lifespan',
        d: 'The ratio of physical bytes written to disk compared to logical bytes the application wrote; high write amplification degrades SSD endurance and can become a throughput bottleneck at scale',
        e: 'Write amplification only matters in HDD-based storage systems, not SSDs',
        f: 'Write amplification is eliminated by using RAID storage configurations',
        mmr: 400,
        tags: ['Database Selection', 'Scalability']
    },
    {
        question: 'How do vector clocks differ from Lamport timestamps for tracking causality in distributed systems?',
        a: 'Lamport timestamps detect concurrent events; vector clocks only detect sequential ordering',
        b: 'Vector clocks require a central coordinator; Lamport timestamps are fully decentralised',
        c: 'Lamport timestamps establish a total order but cannot distinguish causally unrelated concurrent events; vector clocks track per-node logical time, enabling detection of causality, concurrency, and conflict between events',
        d: 'Lamport clocks give a partial order but cannot tell if two events are concurrent; vector clocks can detect whether event A caused B, B caused A, or they are concurrent',
        e: 'Vector clocks and Lamport timestamps provide identical causality guarantees',
        f: 'Vector clocks scale linearly with the number of nodes making them impractical beyond 10 nodes',
        mmr: 400,
        tags: ['Distributed Systems']
    },
    {
        question: 'What are the trade-offs between fanout-on-write and fanout-on-read in social feed systems?',
        a: 'Fanout-on-write is always preferable for social feeds because it guarantees real-time delivery',
        b: 'Fanout-on-read is always preferable because it avoids unnecessary precomputation',
        c: 'Fanout-on-write pre-pushes content to each follower\'s feed at write time (fast reads, expensive writes for high-follower accounts); fanout-on-read computes the feed at query time (cheaper writes, slower reads)',
        d: 'Fanout-on-write precomputes feeds at write time for O(1) reads but is expensive for celebrities with millions of followers; fanout-on-read is write-cheap but merges and sorts at read time',
        e: 'Fanout-on-write is only used for push notifications, not feed generation',
        f: 'Fanout-on-read eliminates all storage requirements for precomputed feeds',
        mmr: 400,
        tags: ['Scalability', 'Distributed Systems']
    },
    {
        question: 'When would you choose a column-oriented database over a row-oriented one?',
        a: 'Column-oriented databases are always faster for OLTP workloads because of their compression',
        b: 'You should use column-oriented databases when your queries update individual rows frequently',
        c: 'Column-oriented databases excel at analytical workloads that scan a few columns across many rows, benefiting from columnar compression and vectorised execution; row-oriented databases are better for OLTP that reads or writes entire rows',
        d: 'Use column stores for OLAP queries that aggregate across many rows on a small set of columns; use row stores for OLTP that accesses all columns of individual rows with random lookups',
        e: 'Column-oriented databases support ACID transactions; row-oriented databases do not',
        f: 'Column-oriented databases are only used in big data systems like Hadoop',
        mmr: 400,
        tags: ['Database Selection']
    },
    {
        question: 'How do you handle distributed transactions across microservices without using two-phase commit?',
        a: 'Avoid all cross-service data mutations by aggregating all data into a single service',
        b: 'Use synchronous HTTP calls with rollback endpoints to coordinate transactions',
        c: 'Use the saga pattern with compensating transactions, or design services to own their data boundaries and use eventual consistency with idempotent event-driven coordination',
        d: 'Replace 2PC with sagas (each step publishes events; compensating transactions undo on failure) or redesign boundaries so transactions are local to a single service',
        e: 'Distributed transactions across services are always handled using XA transactions',
        f: 'Use a shared database for all services to avoid distributed transaction complexity',
        mmr: 400,
        tags: ['Microservices', 'Distributed Systems', 'Database Selection']
    },
    {
        question: 'What is the read-your-writes consistency model and why is it important?',
        a: 'Read-your-writes means all users can immediately read any other user\'s writes',
        b: 'Read-your-writes is only achievable with synchronous replication across all nodes',
        c: 'Read-your-writes guarantees that after a client writes a value, any subsequent reads by the same client will see that value, preventing confusing experiences where edits appear to disappear',
        d: 'A consistency guarantee where a client always sees its own writes in subsequent reads; ensures a user who updates their profile does not immediately see the old version, even on a replica',
        e: 'Read-your-writes is a stronger guarantee than linearisability',
        f: 'Read-your-writes is automatically provided by all distributed databases',
        mmr: 400,
        tags: ['Distributed Systems', 'Database Selection']
    },
    {
        question: 'What is the difference between leader-based and leaderless replication architecture?',
        a: 'Leaderless replication is always preferred because it eliminates single points of failure',
        b: 'Leader-based replication cannot scale reads; leaderless replication cannot scale writes',
        c: 'Leader-based replication serialises writes through one node for strong consistency; leaderless systems accept writes on any node using quorum reads/writes, offering higher availability at the cost of potential conflicts',
        d: 'In leader-based systems, the leader serialises all writes ensuring ordering; in leaderless systems, any replica accepts writes and quorum is used to resolve conflicts, improving availability but requiring conflict resolution',
        e: 'Leaderless replication guarantees linearisability by default through quorum reads',
        f: 'Leader-based replication requires a service mesh for inter-node communication',
        mmr: 400,
        tags: ['Distributed Systems', 'Database Selection']
    }
];
exports.default = distinguishedQuestions;
