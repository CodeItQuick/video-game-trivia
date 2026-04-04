"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const architectQuestions = [
    {
        question: 'What is the primary purpose of a load balancer in a distributed system?',
        a: 'To encrypt traffic between services',
        b: 'To compress data before transmission',
        c: 'To distribute incoming traffic across multiple servers to improve availability and throughput',
        d: 'To route requests evenly so no single server is overwhelmed',
        e: 'To cache responses at the network edge',
        f: 'To translate between different network protocols',
        mmr: 250,
        tags: ['Load Balancing', 'Scalability']
    },
    {
        question: 'What is the key difference between horizontal and vertical scaling?',
        a: 'Horizontal scaling is always cheaper than vertical scaling',
        b: 'Vertical scaling requires more complex software changes',
        c: 'Horizontal scaling adds more machines; vertical scaling adds more resources to an existing machine',
        d: 'Horizontal scaling distributes load across nodes; vertical scaling upgrades a single node\'s capacity',
        e: 'Horizontal scaling is only suitable for stateless applications',
        f: 'Vertical scaling eliminates the need for load balancing',
        mmr: 250,
        tags: ['Scalability', 'Distributed Systems']
    },
    {
        question: 'What is the primary role of a Content Delivery Network (CDN)?',
        a: 'To provide database replication across data centres',
        b: 'To encrypt end-to-end traffic between users and servers',
        c: 'To serve static assets from edge nodes close to the user, reducing latency',
        d: 'To cache content geographically near users so they experience lower load times',
        e: 'To load balance requests across multiple origin servers',
        f: 'To compress and minify assets before delivery',
        mmr: 250,
        tags: ['Scalability', 'Caching']
    },
    {
        question: 'What does the CAP theorem state?',
        a: 'A system must choose between cost, availability, and performance',
        b: 'Consistency requires atomic transactions in all cases',
        c: 'A distributed system can guarantee at most two of: Consistency, Availability, and Partition tolerance',
        d: 'In the presence of a network partition, you must choose between consistency and availability',
        e: 'CAP only applies to relational databases, not NoSQL systems',
        f: 'Partition tolerance can be achieved without sacrificing either consistency or availability',
        mmr: 250,
        tags: ['Distributed Systems', 'Database Selection']
    },
    {
        question: 'What is a message queue used for in a distributed system?',
        a: 'To synchronise clocks between distributed services',
        b: 'To compress and batch network requests',
        c: 'To decouple producers and consumers so they can operate at different rates and independently',
        d: 'To buffer work between services and enable asynchronous communication',
        e: 'To provide guaranteed at-most-once delivery of messages',
        f: 'To replace the need for a database in event-driven systems',
        mmr: 250,
        tags: ['Messaging', 'Microservices']
    },
    {
        question: 'What is database sharding?',
        a: 'Creating read-only replicas of a primary database',
        b: 'Compressing database records to save storage',
        c: 'Partitioning data across multiple database instances so each holds a subset of the total data',
        d: 'Splitting a large database horizontally across nodes to scale write throughput',
        e: 'Encrypting sensitive columns within a single database',
        f: 'Caching query results in memory to reduce database load',
        mmr: 250,
        tags: ['Database Selection', 'Scalability']
    },
    {
        question: 'What is a reverse proxy and what is its primary use?',
        a: 'A server that encrypts outbound traffic on behalf of clients',
        b: 'A database proxy that caches query results',
        c: 'A server that sits in front of backend servers, forwarding client requests and returning responses on their behalf',
        d: 'An intermediary that handles routing, SSL termination, and load balancing for backend services',
        e: 'A proxy that anonymises client requests to protect user identity',
        f: 'A caching layer that stores entire web pages at the edge',
        mmr: 250,
        tags: ['Load Balancing', 'API Design']
    },
    {
        question: 'What is the difference between latency and throughput?',
        a: 'Latency measures data size; throughput measures request count',
        b: 'They are two names for the same metric in distributed systems',
        c: 'Latency is the time to complete one request; throughput is the number of requests completed per unit time',
        d: 'Latency measures response time for a single operation; throughput measures how many operations a system handles per second',
        e: 'Latency decreases as throughput increases in all distributed systems',
        f: 'Throughput measures CPU usage; latency measures network delay',
        mmr: 250,
        tags: ['Scalability', 'Distributed Systems']
    },
    {
        question: 'What is REST and what makes an API RESTful?',
        a: 'REST is a binary protocol like gRPC that uses protocol buffers',
        b: 'REST requires a stateful server that remembers client sessions',
        c: 'REST is an architectural style where resources are addressed by URL, accessed via HTTP verbs, with a stateless server',
        d: 'REST uses HTTP verbs (GET, POST, PUT, DELETE) and treats everything as a resource identified by a URL',
        e: 'REST requires JSON for all request and response payloads',
        f: 'REST is defined by a formal specification maintained by the IETF',
        mmr: 250,
        tags: ['API Design']
    },
    {
        question: 'What is the primary trade-off when adding a caching layer to a system?',
        a: 'Caches always improve both read and write latency equally',
        b: 'Caching removes the need for a persistent database layer',
        c: 'Caching improves read performance at the cost of potential data staleness and cache invalidation complexity',
        d: 'Faster reads at the risk of serving stale data if invalidation is not handled correctly',
        e: 'Caching is only effective for static content and not dynamic queries',
        f: 'A caching layer reduces write latency but increases read latency',
        mmr: 250,
        tags: ['Caching', 'Distributed Systems']
    }
];
exports.default = architectQuestions;
