const seniorDevQuestions = [
    {
        question: 'What is the primary goal of Domain-Driven Design?',
        a: 'To optimize database performance',
        b: 'To minimize code complexity',
        c: 'To align software design with business domain',
        d: 'To align software architecture with business domain',
        mmr: 250,
        tags: ["architecture", "ddd", "design"]
    },
    {
        question: 'What is the main trade-off in the CAP theorem?',
        a: 'Performance versus security concerns',
        b: 'Speed versus accuracy metrics',
        c: 'You can only guarantee two of: Consistency, Availability, Partition tolerance',
        d: 'You can guarantee only two of: Consistency, Availability, Partition tolerance',
        mmr: 280,
        tags: ["distributed-systems", "cap-theorem", "trade-offs"]
    },
    {
        question: 'What is the purpose of bounded contexts in DDD?',
        a: 'To limit database connection pools',
        b: 'To restrict API call rates',
        c: 'To define clear boundaries where domain models apply',
        d: 'To define explicit boundaries where domain models apply',
        mmr: 270,
        tags: ["ddd", "bounded-contexts", "architecture"]
    },
    {
        question: 'What is the difference between orchestration and choreography in microservices?',
        a: 'Orchestration provides better performance',
        b: 'Choreography requires message brokers',
        c: 'Orchestration has central control, choreography uses event-driven coordination',
        d: 'Orchestration uses central control, choreography uses event-driven coordination',
        mmr: 290,
        tags: ["microservices", "orchestration", "choreography"]
    },
    {
        question: 'What is the primary benefit of event sourcing?',
        a: 'Significantly faster query performance',
        b: 'Reduced storage requirements',
        c: 'Complete audit trail and ability to rebuild state',
        d: 'Full audit trail and ability to rebuild state',
        mmr: 285,
        tags: ["event-sourcing", "architecture", "patterns"]
    },
    {
        question: 'What is the strangler pattern used for?',
        a: 'Optimizing system performance',
        b: 'Hardening security posture',
        c: 'Gradually migrating legacy systems',
        d: 'Incrementally migrating legacy systems',
        mmr: 275,
        tags: ["migration", "patterns", "legacy"]
    },
    {
        question: 'What is the main purpose of the saga pattern?',
        a: 'To improve read performance',
        b: 'To reduce system latency',
        c: 'To manage distributed transactions with compensating actions',
        d: 'To handle distributed transactions with compensating actions',
        mmr: 295,
        tags: ["saga", "distributed-transactions", "patterns"]
    },
    {
        question: 'What is temporal coupling in software design?',
        a: 'Time-based operation scheduling',
        b: 'Database timing constraints',
        c: 'When order of operations matters and creates hidden dependencies',
        d: 'When operation order matters and creates hidden dependencies',
        mmr: 265,
        tags: ["coupling", "design", "anti-patterns"]
    },
    {
        question: 'What is the primary challenge with distributed consensus algorithms?',
        a: 'Managing network bandwidth',
        b: 'Handling storage capacity',
        c: 'Maintaining agreement in presence of failures and network partitions',
        d: 'Maintaining agreement despite failures and network partitions',
        mmr: 300,
        tags: ["distributed-systems", "consensus", "algorithms"]
    },
    {
        question: 'What is the purpose of the outbox pattern?',
        a: 'To store application logs',
        b: 'To cache API responses',
        c: 'To ensure reliable event publishing in distributed systems',
        d: 'To guarantee reliable event publishing in distributed systems',
        mmr: 285,
        tags: ["patterns", "distributed-systems", "reliability"]
    },
    {
        question: 'What is the main difference between pessimistic and optimistic offline locking?',
        a: 'Their performance characteristics',
        b: 'Their database vendor support',
        c: 'When conflicts are detected and handled',
        d: 'When conflicts are identified and handled',
        mmr: 270,
        tags: ["concurrency", "locking", "patterns"]
    },
    {
        question: 'What is the primary benefit of hexagonal architecture?',
        a: 'Improved system performance',
        b: 'Simplified deployment process',
        c: 'Isolates business logic from external dependencies',
        d: 'Decouples business logic from external dependencies',
        mmr: 275,
        tags: ["architecture", "hexagonal", "ports-adapters"]
    },
    {
        question: 'What is back-pressure in reactive systems?',
        a: 'Database load management',
        b: 'CPU throttling mechanism',
        c: 'Flow control mechanism to prevent overwhelming consumers',
        d: 'Flow control to prevent overwhelming consumers',
        mmr: 280,
        tags: ["reactive", "back-pressure", "flow-control"]
    },
    {
        question: 'What is the main purpose of aggregate roots in DDD?',
        a: 'To optimize query performance',
        b: 'To minimize storage requirements',
        c: 'To enforce invariants and control access to domain entities',
        d: 'To maintain invariants and control access to domain entities',
        mmr: 275,
        tags: ["ddd", "aggregate-root", "domain-model"]
    },
    {
        question: 'What is the difference between latency and throughput?',
        a: 'Latency measures response time',
        b: 'Throughput measures request volume',
        c: 'Latency is time per request, throughput is requests per time',
        d: 'Latency is duration per request, throughput is requests per time',
        mmr: 260,
        tags: ["performance", "metrics", "fundamentals"]
    },
    {
        question: 'What is the primary challenge with eventual consistency?',
        a: 'Performance degradation issues',
        b: 'Increased operational costs',
        c: 'Handling temporary inconsistent states in application logic',
        d: 'Managing temporary inconsistent states in application logic',
        mmr: 285,
        tags: ["consistency", "distributed-systems", "challenges"]
    },
    {
        question: 'What is the purpose of the anti-corruption layer pattern?',
        a: 'To detect software bugs',
        b: 'To enhance system security',
        c: 'To translate between different domain models',
        d: 'To transform between different domain models',
        mmr: 280,
        tags: ["ddd", "patterns", "integration"]
    },
    {
        question: 'What is the main advantage of CQRS?',
        a: 'Simpler codebase structure',
        b: 'Reduced storage requirements',
        c: 'Optimized read and write models separately',
        d: 'Separate optimization of read and write models',
        mmr: 290,
        tags: ["cqrs", "architecture", "patterns"]
    },
    {
        question: 'What is the bulkhead pattern in microservices?',
        a: 'A comprehensive testing strategy',
        b: 'A specialized deployment method',
        c: 'Isolating resources to prevent cascading failures',
        d: 'Segregating resources to prevent cascading failures',
        mmr: 285,
        tags: ["resilience", "patterns", "microservices"]
    },
    {
        question: 'What is the primary purpose of distributed tracing?',
        a: 'To log application errors',
        b: 'To monitor storage utilization',
        c: 'To track requests across service boundaries',
        d: 'To follow requests across service boundaries',
        mmr: 275,
        tags: ["observability", "tracing", "monitoring"]
    },
    {
        question: 'What is the main challenge with microservices data management?',
        a: 'High storage costs',
        b: 'Slow query performance',
        c: 'Maintaining consistency across service databases',
        d: 'Ensuring consistency across service databases',
        mmr: 290,
        tags: ["microservices", "data-management", "challenges"]
    },
    {
        question: 'What is the purpose of the sidecar pattern?',
        a: 'To improve application performance',
        b: 'To reduce operational costs',
        c: 'To extend functionality without modifying main application',
        d: 'To add functionality without modifying main application',
        mmr: 280,
        tags: ["patterns", "microservices", "deployment"]
    },
    {
        question: 'What is the main benefit of immutable infrastructure?',
        a: 'Lower operational costs',
        b: 'Faster application performance',
        c: 'Predictable deployments and easier rollbacks',
        d: 'Consistent deployments and easier rollbacks',
        mmr: 270,
        tags: ["devops", "infrastructure", "immutability"]
    },
    {
        question: 'What is the primary goal of chaos engineering?',
        a: 'To deliberately break systems',
        b: 'To test system performance',
        c: 'To proactively discover system weaknesses',
        d: 'To identify system weaknesses proactively',
        mmr: 285,
        tags: ["chaos-engineering", "resilience", "testing"]
    },
    {
        question: 'What is the difference between horizontal and vertical partitioning?',
        a: 'Different performance characteristics',
        b: 'Varying cost implications',
        c: 'Horizontal splits rows, vertical splits columns',
        d: 'Horizontal partitions rows, vertical partitions columns',
        mmr: 265,
        tags: ["database", "partitioning", "scalability"]
    },
    {
        question: 'What is the main purpose of the circuit breaker pattern?',
        a: 'To improve system performance',
        b: 'To reduce operational costs',
        c: 'To prevent cascading failures by failing fast',
        d: 'To avoid cascading failures by failing fast',
        mmr: 280,
        tags: ["resilience", "circuit-breaker", "patterns"]
    },
    {
        question: 'What is the primary challenge with distributed caching?',
        a: 'Limited storage capacity',
        b: 'Slow network speed',
        c: 'Cache invalidation and consistency',
        d: 'Cache invalidation and maintaining consistency',
        mmr: 275,
        tags: ["caching", "distributed-systems", "challenges"]
    },
    {
        question: 'What is the purpose of the ambassador pattern?',
        a: 'To route network traffic',
        b: 'To store application data',
        c: 'To offload common client connectivity tasks',
        d: 'To handle common client connectivity tasks',
        mmr: 280,
        tags: ["patterns", "microservices", "proxy"]
    },
    {
        question: 'What is the main benefit of polyglot persistence?',
        a: 'Simpler system architecture',
        b: 'Lower infrastructure costs',
        c: 'Using optimal database for each service need',
        d: 'Selecting optimal database for each service need',
        mmr: 275,
        tags: ["database", "polyglot", "architecture"]
    },
    {
        question: 'What is the primary purpose of service mesh?',
        a: 'To store service data',
        b: 'To deploy microservices',
        c: 'To manage service-to-service communication',
        d: 'To handle service-to-service communication',
        mmr: 290,
        tags: ["service-mesh", "microservices", "infrastructure"]
    },
    {
        question: 'What is the main challenge with event-driven architecture?',
        a: 'Performance degradation issues',
        b: 'High storage requirements',
        c: 'Debugging and tracing event flows',
        d: 'Debugging and following event flows',
        mmr: 285,
        tags: ["event-driven", "architecture", "challenges"]
    },
    {
        question: 'What is the purpose of the retry pattern with exponential backoff?',
        a: 'To improve system performance',
        b: 'To conserve network bandwidth',
        c: 'To handle transient failures without overwhelming services',
        d: 'To manage transient failures without overwhelming services',
        mmr: 270,
        tags: ["resilience", "retry", "patterns"]
    },
    {
        question: 'What is the main difference between reactive and proactive monitoring?',
        a: 'Different cost structures',
        b: 'Different tool requirements',
        c: 'Reactive responds to issues, proactive predicts them',
        d: 'Reactive addresses issues, proactive predicts them',
        mmr: 265,
        tags: ["monitoring", "observability", "operations"]
    },
    {
        question: 'What is the primary benefit of feature toggles?',
        a: 'Improved system performance',
        b: 'Reduced operational costs',
        c: 'Decoupling deployment from release',
        d: 'Separating deployment from release',
        mmr: 270,
        tags: ["feature-toggles", "deployment", "devops"]
    },
    {
        question: 'What is the main purpose of the adapter pattern in integration?',
        a: 'To improve integration speed',
        b: 'To reduce storage requirements',
        c: 'To make incompatible interfaces work together',
        d: 'To enable incompatible interfaces to work together',
        mmr: 260,
        tags: ["patterns", "integration", "adapters"]
    },
    {
        question: 'What is the primary challenge with schema evolution?',
        a: 'Performance degradation issues',
        b: 'Increased storage costs',
        c: 'Maintaining backward and forward compatibility',
        d: 'Ensuring backward and forward compatibility',
        mmr: 280,
        tags: ["database", "schema-evolution", "compatibility"]
    },
    {
        question: 'What is the purpose of correlation IDs?',
        a: 'To improve request performance',
        b: 'To reduce operational costs',
        c: 'To trace requests across distributed systems',
        d: 'To track requests across distributed systems',
        mmr: 270,
        tags: ["observability", "tracing", "distributed-systems"]
    },
    {
        question: 'What is the main benefit of continuous deployment over continuous delivery?',
        a: 'Enhanced testing capabilities',
        b: 'Reduced infrastructure costs',
        c: 'Automated production releases without manual approval',
        d: 'Automatic production releases without manual approval',
        mmr: 275,
        tags: ["devops", "cd", "deployment"]
    },
    {
        question: 'What is the primary purpose of the materialized view pattern?',
        a: 'To reduce storage overhead',
        b: 'To improve security controls',
        c: 'To pre-compute and cache query results',
        d: 'To precompute and cache query results',
        mmr: 275,
        tags: ["patterns", "cqrs", "performance"]
    },
    {
        question: 'What is the main challenge with distributed locks?',
        a: 'High performance overhead',
        b: 'Large storage requirements',
        c: 'Handling lock holder failures and deadlocks',
        d: 'Managing lock holder failures and deadlocks',
        mmr: 290,
        tags: ["distributed-systems", "locking", "concurrency"]
    },
    {
        question: 'What is the purpose of the gateway aggregation pattern?',
        a: 'To store aggregated data',
        b: 'To cache response payloads',
        c: 'To aggregate multiple service calls into single request',
        d: 'To combine multiple service calls into single request',
        mmr: 280,
        tags: ["patterns", "api-gateway", "aggregation"]
    },
    {
        question: 'What is the primary benefit of blue-green deployment?',
        a: 'Reduced infrastructure costs',
        b: 'Improved system performance',
        c: 'Zero-downtime deployments with instant rollback',
        d: 'No-downtime deployments with instant rollback',
        mmr: 270,
        tags: ["deployment", "devops", "strategies"]
    },
    {
        question: 'What is the main purpose of the claims check pattern?',
        a: 'To validate user claims',
        b: 'To cache message data',
        c: 'To handle large messages by storing payload separately',
        d: 'To process large messages by storing payload separately',
        mmr: 285,
        tags: ["patterns", "messaging", "integration"]
    },
    {
        question: 'What is the primary challenge with two-phase commit?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Coordinator failure and resource locking',
        d: 'Coordinator failures and resource locking',
        mmr: 295,
        tags: ["distributed-transactions", "2pc", "challenges"]
    },
    {
        question: 'What is the purpose of the competing consumers pattern?',
        a: 'To reduce operational costs',
        b: 'To improve security controls',
        c: 'To enable parallel message processing',
        d: 'To allow parallel message processing',
        mmr: 275,
        tags: ["patterns", "messaging", "scalability"]
    },
    {
        question: 'What is the main benefit of the database per service pattern?',
        a: 'Simpler query operations',
        b: 'Lower storage costs',
        c: 'Service independence and loose coupling',
        d: 'Service autonomy and loose coupling',
        mmr: 280,
        tags: ["microservices", "database", "patterns"]
    },
    {
        question: 'What is the primary purpose of the leader election pattern?',
        a: 'To improve system performance',
        b: 'To reduce operational costs',
        c: 'To coordinate distributed tasks with single coordinator',
        d: 'To orchestrate distributed tasks with single coordinator',
        mmr: 290,
        tags: ["distributed-systems", "coordination", "patterns"]
    },
    {
        question: 'What is the main challenge with distributed rate limiting?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Synchronizing counters across nodes',
        d: 'Coordinating counters across nodes',
        mmr: 285,
        tags: ["rate-limiting", "distributed-systems", "challenges"]
    },
    {
        question: 'What is the purpose of the priority queue pattern?',
        a: 'To reduce message latency',
        b: 'To minimize storage usage',
        c: 'To process high-priority messages first',
        d: 'To handle high-priority messages first',
        mmr: 270,
        tags: ["patterns", "messaging", "queueing"]
    },
    {
        question: 'What is the primary benefit of containerization for microservices?',
        a: 'Reduced infrastructure costs',
        b: 'Improved application performance',
        c: 'Consistent environments and isolation',
        d: 'Uniform environments and isolation',
        mmr: 265,
        tags: ["containers", "microservices", "deployment"]
    },
    {
        question: 'What is the main purpose of the scheduler agent supervisor pattern?',
        a: 'To monitor system performance',
        b: 'To cache workflow data',
        c: 'To coordinate distributed workflow steps',
        d: 'To orchestrate distributed workflow steps',
        mmr: 295,
        tags: ["patterns", "distributed-systems", "orchestration"]
    },
    {
        question: 'What is the primary challenge with serverless architectures?',
        a: 'Complex security issues',
        b: 'Persistent performance problems',
        c: 'Cold starts and state management',
        d: 'Cold starts and managing state',
        mmr: 280,
        tags: ["serverless", "challenges", "architecture"]
    },
    {
        question: 'What is the purpose of the pipes and filters pattern?',
        a: 'To improve processing performance',
        b: 'To reduce component coupling',
        c: 'To process data through series of transformations',
        d: 'To transform data through series of processing steps',
        mmr: 270,
        tags: ["patterns", "data-processing", "architecture"]
    },
    {
        question: 'What is the main benefit of the event sourcing pattern?',
        a: 'Simpler query operations',
        b: 'Reduced storage requirements',
        c: 'Complete audit trail and temporal queries',
        d: 'Full audit trail and temporal queries',
        mmr: 290,
        tags: ["event-sourcing", "patterns", "architecture"]
    },
    {
        question: 'What is the primary purpose of the valet key pattern?',
        a: 'To authenticate system users',
        b: 'To cache security tokens',
        c: 'To provide limited direct access to resources',
        d: 'To grant limited direct access to resources',
        mmr: 280,
        tags: ["patterns", "security", "access-control"]
    },
    {
        question: 'What is the main challenge with global secondary indexes?',
        a: 'Poor query performance',
        b: 'High storage overhead',
        c: 'Eventual consistency and update latency',
        d: 'Eventual consistency and updating latency',
        mmr: 285,
        tags: ["database", "indexing", "challenges"]
    },
    {
        question: 'What is the purpose of the federated identity pattern?',
        a: 'To improve authentication performance',
        b: 'To reduce storage requirements',
        c: 'To delegate authentication to external providers',
        d: 'To outsource authentication to external providers',
        mmr: 275,
        tags: ["security", "authentication", "patterns"]
    },
    {
        question: 'What is the primary benefit of GraphQL over REST?',
        a: 'Enhanced security controls',
        b: 'Reduced network latency',
        c: 'Clients request exactly the data they need',
        d: 'Clients specify exactly the data they need',
        mmr: 270,
        tags: ["graphql", "rest", "api"]
    },
    {
        question: 'What is the main purpose of the index table pattern?',
        a: 'To reduce storage overhead',
        b: 'To improve security controls',
        c: 'To enable efficient queries on non-primary keys',
        d: 'To support efficient queries on non-primary keys',
        mmr: 280,
        tags: ["patterns", "database", "indexing"]
    },
    {
        question: 'What is the primary challenge with distributed joins?',
        a: 'High storage requirements',
        b: 'Excessive CPU overhead',
        c: 'Network latency and data shuffling',
        d: 'Network latency and shuffling data',
        mmr: 290,
        tags: ["distributed-systems", "database", "challenges"]
    },
    {
        question: 'What is the purpose of the gatekeeper pattern?',
        a: 'To balance system load',
        b: 'To cache request responses',
        c: 'To protect applications by validating requests',
        d: 'To secure applications by validating requests',
        mmr: 275,
        tags: ["security", "patterns", "validation"]
    },
    {
        question: 'What is the main benefit of infrastructure as code?',
        a: 'Improved system performance',
        b: 'Reduced operational costs',
        c: 'Reproducible and version-controlled infrastructure',
        d: 'Repeatable and version-controlled infrastructure',
        mmr: 270,
        tags: ["devops", "iac", "infrastructure"]
    },
    {
        question: 'What is the primary purpose of the cache-aside pattern?',
        a: 'To improve security controls',
        b: 'To reduce storage requirements',
        c: 'To load data into cache on demand',
        d: 'To populate cache with data on demand',
        mmr: 270,
        tags: ["caching", "patterns", "performance"]
    },
    {
        question: 'What is the main challenge with distributed counters?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Maintaining accuracy across concurrent updates',
        d: 'Ensuring accuracy across concurrent updates',
        mmr: 285,
        tags: ["distributed-systems", "counters", "challenges"]
    },
    {
        question: 'What is the purpose of the health endpoint monitoring pattern?',
        a: 'To improve system performance',
        b: 'To reduce operational costs',
        c: 'To verify application availability and responsiveness',
        d: 'To check application availability and responsiveness',
        mmr: 265,
        tags: ["monitoring", "health-checks", "patterns"]
    },
    {
        question: 'What is the primary benefit of asynchronous messaging?',
        a: 'Reduced operational costs',
        b: 'Enhanced security controls',
        c: 'Decoupling and resilience to failures',
        d: 'Loose coupling and resilience to failures',
        mmr: 275,
        tags: ["messaging", "async", "architecture"]
    },
    {
        question: 'What is the main purpose of the sharding pattern?',
        a: 'To improve security controls',
        b: 'To reduce storage overhead',
        d: 'To partition data horizontally for scalability',
        mmr: 280,
        tags: ["database", "sharding", "scalability"]
    },
    {
        question: 'What is the primary challenge with microservices security?',
        a: 'High performance overhead',
        b: 'Large storage requirements',
        c: 'Securing inter-service communication',
        d: 'Protecting inter-service communication',
        mmr: 285,
        tags: ["microservices", "security", "challenges"]
    },
    {
        question: 'What is the purpose of the static content hosting pattern?',
        a: 'To improve security controls',
        b: 'To reduce operational costs',
        c: 'To deliver static assets efficiently via CDN',
        d: 'To serve static assets efficiently via CDN',
        mmr: 260,
        tags: ["patterns", "cdn", "performance"]
    },
    {
        question: 'What is the main benefit of the strangler fig pattern?',
        a: 'Improved system performance',
        b: 'Reduced operational costs',
        c: 'Incremental migration with reduced risk',
        d: 'Gradual migration with reduced risk',
        mmr: 280,
        tags: ["migration", "patterns", "modernization"]
    },
    {
        question: 'What is the primary purpose of the throttling pattern?',
        a: 'To improve system performance',
        b: 'To reduce storage overhead',
        c: 'To control resource consumption',
        d: 'To manage resource consumption',
        mmr: 270,
        tags: ["patterns", "rate-limiting", "resources"]
    },
    {
        question: 'What is the main challenge with distributed transactions?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Maintaining ACID properties across services',
        d: 'Preserving ACID properties across services',
        mmr: 295,
        tags: ["distributed-systems", "transactions", "challenges"]
    },
    {
        question: 'What is the purpose of the command query responsibility segregation?',
        a: 'To improve security controls',
        b: 'To reduce system complexity',
        c: 'To separate read and write concerns',
        d: 'To divide read and write concerns',
        mmr: 290,
        tags: ["cqrs", "patterns", "architecture"]
    },
    {
        question: 'What is the primary benefit of the api composition pattern?',
        a: 'Enhanced security controls',
        b: 'Reduced network latency',
        c: 'Aggregating data from multiple services',
        d: 'Combining data from multiple services',
        mmr: 280,
        tags: ["patterns", "api", "composition"]
    },
    {
        question: 'What is the main purpose of the compensating transaction pattern?',
        a: 'To improve system performance',
        b: 'To reduce operational costs',
        c: 'To undo effects of failed distributed operations',
        d: 'To reverse effects of failed distributed operations',
        mmr: 290,
        tags: ["patterns", "transactions", "saga"]
    },
    {
        question: 'What is the primary challenge with stream processing?',
        a: 'High storage requirements',
        b: 'Excessive CPU overhead',
        c: 'Handling late-arriving and out-of-order data',
        d: 'Processing late-arriving and out-of-order data',
        mmr: 285,
        tags: ["stream-processing", "challenges", "data"]
    },
    {
        question: 'What is the purpose of the external configuration store pattern?',
        a: 'To improve system performance',
        b: 'To reduce storage overhead',
        c: 'To manage configuration separately from code',
        d: 'To store configuration separately from code',
        mmr: 270,
        tags: ["patterns", "configuration", "devops"]
    },
    {
        question: 'What is the main benefit of immutable data structures?',
        a: 'Improved system performance',
        b: 'Reduced memory usage',
        c: 'Thread-safety and predictable behavior',
        d: 'Thread-safe and predictable behavior',
        mmr: 275,
        tags: ["immutability", "data-structures", "concurrency"]
    },
    {
        question: 'What is the primary purpose of the gateway routing pattern?',
        a: 'To cache request responses',
        b: 'To store service data',
        c: 'To route requests to appropriate service',
        d: 'To direct requests to appropriate service',
        mmr: 270,
        tags: ["patterns", "routing", "api-gateway"]
    },
    {
        question: 'What is the main challenge with eventually consistent systems?',
        a: 'Performance degradation issues',
        b: 'Complex security risks',
        c: 'Application complexity handling temporary inconsistency',
        d: 'Application complexity managing temporary inconsistency',
        mmr: 285,
        tags: ["consistency", "distributed-systems", "challenges"]
    },
    {
        question: 'What is the purpose of the compute resource consolidation pattern?',
        a: 'To improve security controls',
        b: 'To simplify codebase structure',
        c: 'To optimize resource utilization',
        d: 'To maximize resource utilization',
        mmr: 275,
        tags: ["patterns", "resources", "optimization"]
    },
    {
        question: 'What is the primary benefit of the backends for frontends pattern?',
        a: 'Reduced operational costs',
        b: 'Enhanced security controls',
        c: 'Optimized APIs for specific client needs',
        d: 'Tailored APIs for specific client needs',
        mmr: 280,
        tags: ["patterns", "bff", "api"]
    },
    {
        question: 'What is the main purpose of the publisher-subscriber pattern?',
        a: 'To improve system performance',
        b: 'To reduce storage overhead',
        c: 'To enable event-driven communication',
        d: 'To support event-driven communication',
        mmr: 270,
        tags: ["patterns", "messaging", "pub-sub"]
    },
    {
        question: 'What is the primary challenge with distributed debugging?',
        a: 'High storage requirements',
        b: 'Limited network bandwidth',
        c: 'Correlating events across multiple services',
        d: 'Linking events across multiple services',
        mmr: 280,
        tags: ["debugging", "distributed-systems", "challenges"]
    },
    {
        question: 'What is the purpose of the leader-follower replication?',
        a: 'To improve security controls',
        b: 'To reduce operational costs',
        c: 'To scale reads and provide redundancy',
        d: 'To distribute reads and provide redundancy',
        mmr: 275,
        tags: ["replication", "database", "patterns"]
    },
    {
        question: 'What is the main benefit of the anti-corruption layer?',
        a: 'Improved system performance',
        b: 'Reduced operational costs',
        c: 'Isolating domain model from external systems',
        d: 'Protecting domain model from external systems',
        mmr: 285,
        tags: ["ddd", "patterns", "integration"]
    },
    {
        question: 'What is the primary purpose of the sequential convoy pattern?',
        a: 'To improve processing performance',
        b: 'To reduce message latency',
        c: 'To process related messages in order',
        d: 'To handle related messages in order',
        mmr: 290,
        tags: ["patterns", "messaging", "ordering"]
    },
    {
        question: 'What is the main challenge with cross-region replication?',
        a: 'High storage costs',
        b: 'Excessive CPU usage',
        c: 'Network latency and consistency trade-offs',
        d: 'Network latency and maintaining consistency',
        mmr: 285,
        tags: ["replication", "distributed-systems", "challenges"]
    },
    {
        question: 'What is the purpose of the runtime reconfiguration pattern?',
        a: 'To improve security controls',
        b: 'To reduce storage overhead',
        c: 'To change behavior without redeployment',
        d: 'To modify behavior without redeployment',
        mmr: 275,
        tags: ["patterns", "configuration", "flexibility"]
    },
    {
        question: 'What is the primary benefit of semantic versioning?',
        a: 'Improved system performance',
        b: 'Reduced operational costs',
        c: 'Clear communication of breaking changes',
        d: 'Explicit communication of breaking changes',
        mmr: 260,
        tags: ["versioning", "api", "compatibility"]
    },
    {
        question: 'What is the main purpose of the event notification pattern?',
        a: 'To improve system performance',
        b: 'To reduce component coupling',
        c: 'To inform systems of state changes',
        d: 'To notify systems of state changes',
        mmr: 270,
        tags: ["patterns", "events", "integration"]
    },
    {
        question: 'What is the primary challenge with multi-tenancy?',
        a: 'High performance overhead',
        b: 'Large storage requirements',
        c: 'Data isolation and tenant customization',
        d: 'Isolating data and customizing tenants',
        mmr: 285,
        tags: ["multi-tenancy", "architecture", "challenges"]
    },
    {
        question: 'What is the purpose of the deployment stamps pattern?',
        a: 'To improve security controls',
        b: 'To reduce operational costs',
        c: 'To deploy multiple independent copies',
        d: 'To create multiple independent deployments',
        mmr: 280,
        tags: ["patterns", "deployment", "scalability"]
    },
    {
        question: 'What is the main benefit of continuous integration?',
        a: 'Reduced operational costs',
        b: 'Improved system performance',
        c: 'Early detection of integration issues',
        d: 'Quick detection of integration issues',
        mmr: 265,
        tags: ["ci", "devops", "quality"]
    },
    {
        question: 'What is the primary purpose of the async request-reply pattern?',
        a: 'To improve system performance',
        b: 'To reduce storage overhead',
        c: 'To handle long-running operations',
        d: 'To manage long-running operations',
        mmr: 280,
        tags: ["patterns", "async", "messaging"]
    },
    {
        question: 'What is the main challenge with schema-on-read?',
        a: 'High storage overhead',
        b: 'Complex security risks',
        c: 'Query complexity and performance',
        d: 'Complex queries and performance',
        mmr: 280,
        tags: ["database", "schema", "challenges"]
    },
    {
        question: 'What is the purpose of the geode pattern?',
        a: 'To improve security controls',
        b: 'To reduce operational costs',
        c: 'To deploy identical stacks in multiple regions',
        d: 'To replicate identical stacks in multiple regions',
        mmr: 285,
        tags: ["patterns", "geo-distribution", "deployment"]
    },
    {
        question: 'What is the primary benefit of infrastructure monitoring?',
        a: 'Reduced operational costs',
        b: 'Enhanced security controls',
        c: 'Proactive issue detection and capacity planning',
        d: 'Early issue detection and capacity planning',
        mmr: 270,
        tags: ["monitoring", "observability", "operations"]
    },
    {
        question: 'What is the main purpose of the materialized view pattern?',
        a: 'To improve security controls',
        b: 'To reduce storage overhead',
        c: 'To pre-aggregate data for fast queries',
        d: 'To precompute data for fast queries',
        mmr: 280,
        tags: ["patterns", "cqrs", "performance"]
    },
    {
        question: 'What is the primary challenge with GraphQL?',
        a: 'Complex security issues',
        b: 'High storage overhead',
        c: 'Query complexity and N+1 problems',
        d: 'Complex queries and N+1 problems',
        mmr: 275,
        tags: ["graphql", "challenges", "api"]
    },
    {
        question: 'What is the purpose of the valet key pattern?',
        a: 'To authenticate system users',
        b: 'To cache security keys',
        c: 'To provide time-limited direct access',
        d: 'To grant time-limited direct access',
        mmr: 280,
        tags: ["security", "patterns", "access"]
    },
    {
        question: 'What is the main benefit of the shared-nothing architecture?',
        a: 'Reduced operational costs',
        b: 'Enhanced security controls',
        c: 'Independent scaling without shared resources',
        d: 'Autonomous scaling without shared resources',
        mmr: 285,
        tags: ["architecture", "scalability", "patterns"]
    },
    {
        question: 'What is the primary purpose of the choreography pattern?',
        a: 'To improve system performance',
        b: 'To reduce operational costs',
        c: 'To coordinate services through events',
        d: 'To orchestrate services through events',
        mmr: 285,
        tags: ["patterns", "microservices", "coordination"]
    },
    {
        question: 'What is the main challenge with time-series databases?',
        a: 'Complex security risks',
        b: 'Excessive CPU overhead',
        c: 'Data retention and aggregation strategies',
        d: 'Retaining data and aggregation strategies',
        mmr: 280,
        tags: ["database", "time-series", "challenges"]
    },
    {
        question: 'What is the purpose of the throttling pattern?',
        a: 'To improve security controls',
        b: 'To reduce storage overhead',
        c: 'To prevent resource exhaustion',
        d: 'To avoid resource exhaustion',
        mmr: 270,
        tags: ["patterns", "resources", "protection"]
    },
    {
        question: 'What is the primary benefit of the saga pattern?',
        a: 'Improved system performance',
        b: 'Reduced operational costs',
        c: 'Managing distributed transactions without locks',
        d: 'Handling distributed transactions without locks',
        mmr: 295,
        tags: ["saga", "patterns", "transactions"]
    },
    {
        question: 'What is the main purpose of the ambassador pattern?',
        a: 'To balance system load',
        b: 'To cache application data',
        c: 'To offload common client tasks',
        d: 'To delegate common client tasks',
        mmr: 280,
        tags: ["patterns", "proxy", "microservices"]
    },
    {
        question: 'What is the primary challenge with distributed time?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Clock synchronization and ordering events',
        d: 'Synchronizing clocks and ordering events',
        mmr: 290,
        tags: ["distributed-systems", "time", "challenges"]
    },
    {
        question: 'What is the purpose of the gateway offloading pattern?',
        a: 'To improve security controls',
        b: 'To reduce storage overhead',
        c: 'To move shared functionality to gateway',
        d: 'To relocate shared functionality to gateway',
        mmr: 275,
        tags: ["patterns", "api-gateway", "offloading"]
    },
    {
        question: 'What is the main benefit of blue-green deployment?',
        a: 'Reduced operational costs',
        b: 'Improved system performance',
        c: 'Risk-free rollback capability',
        d: 'Zero-risk rollback capability',
        mmr: 270,
        tags: ["deployment", "patterns", "devops"]
    },
    {
        question: 'What is the primary purpose of the queue-based load leveling pattern?',
        a: 'To improve security controls',
        b: 'To reduce operational costs',
        c: 'To buffer requests and smooth load',
        d: 'To queue requests and smooth load',
        mmr: 280,
        tags: ["patterns", "messaging", "scalability"]
    },
    {
        question: 'What is the main challenge with log aggregation?',
        a: 'High storage costs',
        b: 'Excessive CPU overhead',
        c: 'Volume, velocity, and correlation',
        d: 'Volume, speed, and correlation',
        mmr: 275,
        tags: ["logging", "observability", "challenges"]
    },
    {
        question: 'What is the purpose of the scheduler agent supervisor pattern?',
        a: 'To improve system performance',
        b: 'To reduce storage overhead',
        c: 'To manage resilient distributed workflows',
        d: 'To coordinate resilient distributed workflows',
        mmr: 295,
        tags: ["patterns", "orchestration", "resilience"]
    },
    {
        question: 'What is the primary benefit of polyglot programming?',
        a: 'Reduced operational costs',
        b: 'Enhanced security controls',
        c: 'Using best language for each problem',
        d: 'Selecting optimal language for each problem',
        mmr: 275,
        tags: ["polyglot", "architecture", "languages"]
    },
    {
        question: 'What is the main purpose of the bulkhead pattern?',
        a: 'To improve system performance',
        b: 'To reduce operational costs',
        c: 'To isolate failures to prevent cascades',
        d: 'To contain failures to prevent cascades',
        mmr: 285,
        tags: ["resilience", "patterns", "isolation"]
    },
    {
        question: 'What is the primary challenge with serverless functions?',
        a: 'Complex security issues',
        b: 'Large storage requirements',
        c: 'Cold starts and execution limits',
        d: 'Cold starts and runtime limits',
        mmr: 280,
        tags: ["serverless", "challenges", "functions"]
    },
    {
        question: 'What is the purpose of the event store pattern?',
        a: 'To improve system performance',
        b: 'To reduce storage overhead',
        c: 'To persist events as source of truth',
        d: 'To store events as source of truth',
        mmr: 290,
        tags: ["patterns", "event-sourcing", "storage"]
    },
    {
        question: 'What is the main benefit of infrastructure as code?',
        a: 'Improved system performance',
        b: 'Reduced operational costs',
        c: 'Reproducibility and version control',
        d: 'Repeatability and version control',
        mmr: 270,
        tags: ["iac", "devops", "infrastructure"]
    },
    {
        question: 'What is the primary purpose of the retry with exponential backoff?',
        a: 'To improve security controls',
        b: 'To reduce operational costs',
        c: 'To handle transient failures gracefully',
        d: 'To manage transient failures gracefully',
        mmr: 270,
        tags: ["resilience", "patterns", "retry"]
    },
    {
        question: 'What is the main challenge with multi-region deployments?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Data consistency and latency',
        d: 'Maintaining data consistency and latency',
        mmr: 285,
        tags: ["deployment", "geo-distribution", "challenges"]
    },
    {
        question: 'What is the purpose of the pipes and filters architecture?',
        a: 'To improve security controls',
        b: 'To reduce storage overhead',
        c: 'To decompose complex processing into stages',
        d: 'To break down complex processing into stages',
        mmr: 275,
        tags: ["architecture", "patterns", "processing"]
    },
    {
        question: 'What is the primary benefit of the sidecar pattern?',
        a: 'Reduced operational costs',
        b: 'Improved system performance',
        c: 'Cross-cutting concerns without code changes',
        d: 'Handling cross-cutting concerns without code changes',
        mmr: 280,
        tags: ["patterns", "sidecar", "microservices"]
    },
    {
        question: 'What is the main purpose of the command pattern in distributed systems?',
        a: 'To improve system performance',
        b: 'To reduce storage overhead',
        c: 'To encapsulate requests as objects',
        d: 'To package requests as objects',
        mmr: 275,
        tags: ["patterns", "command", "distributed-systems"]
    },
    {
        question: 'What is the primary challenge with batch processing?',
        a: 'High storage overhead',
        b: 'Limited network bandwidth',
        c: 'Latency and resource scheduling',
        d: 'Processing latency and resource scheduling',
        mmr: 275,
        tags: ["batch-processing", "challenges", "data"]
    },
    {
        question: 'What is the purpose of the cache warming pattern?',
        a: 'To improve security controls',
        b: 'To reduce operational costs',
        c: 'To pre-load cache before traffic',
        d: 'To preload cache before traffic',
        mmr: 270,
        tags: ["caching", "patterns", "performance"]
    },
    {
        question: 'What is the main benefit of the write-ahead log?',
        a: 'Improved system performance',
        b: 'Reduced storage requirements',
        c: 'Durability and crash recovery',
        d: 'Data durability and crash recovery',
        mmr: 285,
        tags: ["database", "wal", "durability"]
    },
    {
        question: 'What is the primary purpose of the competing consumers pattern?',
        a: 'To improve security controls',
        b: 'To reduce operational costs',
        c: 'To enable parallel message processing',
        d: 'To support parallel message processing',
        mmr: 275,
        tags: ["patterns", "messaging", "parallelism"]
    },
    {
        question: 'What is the main challenge with schema migrations?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Zero-downtime and rollback safety',
        d: 'Achieving zero-downtime and rollback safety',
        mmr: 280,
        tags: ["database", "migrations", "challenges"]
    },
    {
        question: 'What is the purpose of the claim check pattern?',
        a: 'To validate security claims',
        b: 'To store message claims',
        c: 'To handle large message payloads',
        d: 'To process large message payloads',
        mmr: 285,
        tags: ["patterns", "messaging", "integration"]
    },
    {
        question: 'What is the primary benefit of the database per service?',
        a: 'Improved system performance',
        b: 'Reduced operational costs',
        c: 'Service autonomy and loose coupling',
        d: 'Service independence and loose coupling',
        mmr: 280,
        tags: ["microservices", "database", "patterns"]
    },
    {
        question: 'What is the main purpose of the leader election?',
        a: 'To improve system performance',
        b: 'To reduce operational costs',
        c: 'To coordinate distributed activities',
        d: 'To orchestrate distributed activities',
        mmr: 290,
        tags: ["distributed-systems", "coordination", "patterns"]
    },
    {
        question: 'What is the primary challenge with API versioning?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Maintaining multiple versions and migration',
        d: 'Supporting multiple versions and migration',
        mmr: 275,
        tags: ["api", "versioning", "challenges"]
    },
    {
        question: 'What is the purpose of the priority queue pattern?',
        a: 'To improve security controls',
        b: 'To reduce storage overhead',
        c: 'To process critical messages first',
        d: 'To handle critical messages first',
        mmr: 270,
        tags: ["patterns", "messaging", "priority"]
    },
    {
        question: 'What is the main benefit of the hexagonal architecture?',
        a: 'Improved system performance',
        b: 'Reduced operational costs',
        c: 'Testability and framework independence',
        d: 'Testable code and framework independence',
        mmr: 280,
        tags: ["architecture", "hexagonal", "patterns"]
    },
    {
        question: 'What is the primary purpose of the gateway aggregation?',
        a: 'To improve security controls',
        b: 'To reduce operational costs',
        c: 'To combine multiple service calls',
        d: 'To merge multiple service calls',
        mmr: 280,
        tags: ["patterns", "api-gateway", "aggregation"]
    },
    {
        question: 'What is the main challenge with event replay?',
        a: 'High storage costs',
        b: 'Excessive CPU overhead',
        c: 'Non-idempotent operations and side effects',
        d: 'Non-idempotent operations and unintended effects',
        mmr: 290,
        tags: ["event-sourcing", "challenges", "replay"]
    },
    {
        question: 'What is the purpose of the federated authentication?',
        a: 'To improve system performance',
        b: 'To reduce storage overhead',
        c: 'To delegate authentication to trusted providers',
        d: 'To outsource authentication to trusted providers',
        mmr: 275,
        tags: ["security", "authentication", "federation"]
    },
    {
        question: 'What is the primary benefit of canary deployments?',
        a: 'Reduced operational costs',
        b: 'Enhanced security controls',
        c: 'Gradual rollout with early issue detection',
        d: 'Incremental rollout with early issue detection',
        mmr: 275,
        tags: ["deployment", "patterns", "devops"]
    },
    {
        question: 'What is the main purpose of the external configuration store?',
        a: 'To improve system performance',
        b: 'To reduce operational costs',
        c: 'To centralize configuration management',
        d: 'To consolidate configuration management',
        mmr: 270,
        tags: ["patterns", "configuration", "management"]
    },
    {
        question: 'What is the primary challenge with service discovery?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Handling dynamic topology changes',
        d: 'Managing dynamic topology changes',
        mmr: 280,
        tags: ["service-discovery", "challenges", "microservices"]
    },
    {
        question: 'What is the purpose of the gatekeeper pattern?',
        a: 'To balance system load',
        b: 'To cache application data',
        c: 'To validate and sanitize requests',
        d: 'To verify and sanitize requests',
        mmr: 275,
        tags: ["security", "patterns", "validation"]
    },
    {
        question: 'What is the main benefit of the anti-corruption layer?',
        a: 'Improved system performance',
        b: 'Reduced operational costs',
        c: 'Protecting domain model from external changes',
        d: 'Shielding domain model from external changes',
        mmr: 285,
        tags: ["ddd", "patterns", "integration"]
    },
    {
        question: 'What is the primary purpose of the valet key?',
        a: 'To authenticate system users',
        b: 'To encrypt application data',
        c: 'To provide temporary direct access',
        d: 'To grant temporary direct access',
        mmr: 280,
        tags: ["security", "patterns", "access"]
    },
    {
        question: 'What is the main challenge with distributed consensus?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Achieving agreement with failures',
        d: 'Reaching agreement with failures',
        mmr: 300,
        tags: ["distributed-systems", "consensus", "challenges"]
    },
    {
        question: 'What is the purpose of the sequential convoy?',
        a: 'To improve system performance',
        b: 'To reduce operational costs',
        c: 'To ensure ordered message processing',
        d: 'To guarantee ordered message processing',
        mmr: 290,
        tags: ["patterns", "messaging", "ordering"]
    },
    {
        question: 'What is the primary benefit of the shared-nothing architecture?',
        a: 'Reduced operational costs',
        b: 'Enhanced security controls',
        c: 'Linear scalability without contention',
        d: 'Horizontal scalability without contention',
        mmr: 285,
        tags: ["architecture", "scalability", "patterns"]
    },
    {
        question: 'What is the main purpose of the runtime reconfiguration?',
        a: 'To improve security controls',
        b: 'To reduce storage overhead',
        c: 'To change settings without restart',
        d: 'To modify settings without restart',
        mmr: 275,
        tags: ["patterns", "configuration", "runtime"]
    },
    {
        question: 'What is the primary challenge with reactive systems?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Managing backpressure and complexity',
        d: 'Handling backpressure and complexity',
        mmr: 285,
        tags: ["reactive", "challenges", "architecture"]
    },
    {
        question: 'What is the purpose of the deployment stamps?',
        a: 'To improve security controls',
        b: 'To reduce operational costs',
        c: 'To scale by replicating entire stacks',
        d: 'To scale by duplicating entire stacks',
        mmr: 280,
        tags: ["patterns", "deployment", "scalability"]
    },
    {
        question: 'What is the main benefit of the event-driven architecture?',
        a: 'Improved system performance',
        b: 'Reduced operational costs',
        c: 'Loose coupling and scalability',
        d: 'Decoupled components and scalability',
        mmr: 280,
        tags: ["architecture", "event-driven", "patterns"]
    },
    {
        question: 'What is the primary purpose of the geodes pattern?',
        a: 'To improve system performance',
        b: 'To reduce operational costs',
        c: 'To deploy across multiple geographic regions',
        d: 'To replicate across multiple geographic regions',
        mmr: 285,
        tags: ["patterns", "geo-distribution", "deployment"]
    },
    {
        question: 'What is the main challenge with CQRS?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Eventual consistency between read and write models',
        d: 'Maintaining consistency between read and write models',
        mmr: 290,
        tags: ["cqrs", "challenges", "architecture"]
    },
    {
        question: 'What is the purpose of the health endpoint monitoring?',
        a: 'To improve system performance',
        b: 'To reduce storage overhead',
        c: 'To verify service health and availability',
        d: 'To check service health and availability',
        mmr: 265,
        tags: ["monitoring", "patterns", "health"]
    },
    {
        question: 'What is the primary benefit of the backends for frontends?',
        a: 'Reduced operational costs',
        b: 'Enhanced security controls',
        c: 'Tailored APIs for different clients',
        d: 'Customized APIs for different clients',
        mmr: 280,
        tags: ["patterns", "bff", "api"]
    },
    {
        question: 'What is the main purpose of the compute resource consolidation?',
        a: 'To improve security controls',
        b: 'To reduce operational costs',
        c: 'To optimize resource utilization',
        d: 'To maximize resource utilization',
        mmr: 275,
        tags: ["patterns", "resources", "optimization"]
    },
    {
        question: 'What is the primary challenge with distributed logging?',
        a: 'High storage costs',
        b: 'Excessive CPU overhead',
        c: 'Correlation and aggregation at scale',
        d: 'Correlating and aggregating at scale',
        mmr: 280,
        tags: ["logging", "challenges", "observability"]
    },
    {
        question: 'What is the purpose of the materialized view in CQRS?',
        a: 'To improve security controls',
        b: 'To reduce storage overhead',
        c: 'To optimize read queries',
        d: 'To enhance read queries',
        mmr: 285,
        tags: ["cqrs", "patterns", "performance"]
    },
    {
        question: 'What is the main benefit of the strangler fig migration?',
        a: 'Improved system performance',
        b: 'Reduced operational costs',
        c: 'Incremental replacement with minimal risk',
        d: 'Gradual replacement with minimal risk',
        mmr: 280,
        tags: ["migration", "patterns", "modernization"]
    },
    {
        question: 'What is the primary purpose of the publisher-subscriber?',
        a: 'To improve system performance',
        b: 'To reduce operational costs',
        c: 'To decouple event producers from consumers',
        d: 'To separate event producers from consumers',
        mmr: 270,
        tags: ["patterns", "messaging", "pub-sub"]
    },
    {
        question: 'What is the main challenge with microservices testing?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Testing interactions and end-to-end scenarios',
        d: 'Validating interactions and end-to-end scenarios',
        mmr: 285,
        tags: ["testing", "microservices", "challenges"]
    },
    {
        question: 'What is the purpose of the async request-reply?',
        a: 'To improve security controls',
        b: 'To reduce storage overhead',
        c: 'To handle long-running operations asynchronously',
        d: 'To manage long-running operations asynchronously',
        mmr: 280,
        tags: ["patterns", "async", "messaging"]
    },
    {
        question: 'What is the primary benefit of the twelve-factor app methodology?',
        a: 'Improved system performance',
        b: 'Reduced operational costs',
        c: 'Portable and scalable cloud-native applications',
        d: 'Portable and scalable cloud applications',
        mmr: 275,
        tags: ["twelve-factor", "cloud-native", "methodology"]
    },
    {
        question: 'What is the main purpose of the sharding strategy?',
        a: 'To improve security controls',
        b: 'To reduce operational costs',
        c: 'To partition data for horizontal scaling',
        d: 'To divide data for horizontal scaling',
        mmr: 280,
        tags: ["database", "sharding", "scalability"]
    },
    {
        question: 'What is the primary challenge with distributed caching?',
        a: 'High storage overhead',
        b: 'Excessive CPU usage',
        c: 'Cache coherence and invalidation',
        d: 'Maintaining cache coherence and invalidation',
        mmr: 280,
        tags: ["caching", "challenges", "distributed-systems"]
    },
    {
        question: 'What is the purpose of the gateway offloading?',
        a: 'To improve system performance',
        b: 'To reduce operational costs',
        c: 'To centralize cross-cutting concerns',
        d: 'To consolidate cross-cutting concerns',
        mmr: 275,
        tags: ["patterns", "api-gateway", "offloading"]
    },
    {
        question: 'What is the main benefit of the index table pattern?',
        a: 'Enhanced security controls',
        b: 'Reduced storage requirements',
        c: 'Efficient queries on alternate keys',
        d: 'Fast queries on alternate keys',
        mmr: 280,
        tags: ["patterns", "database", "indexing"]
    },
    {
        question: 'What is the primary purpose of the throttling pattern?',
        a: 'To improve security controls',
        b: 'To reduce operational costs',
        c: 'To control consumption and prevent overload',
        d: 'To manage consumption and prevent overload',
        mmr: 270,
        tags: ["patterns", "throttling", "protection"]
    },
    {
        question: 'What is the main challenge with polyglot persistence?',
        a: 'High storage costs',
        b: 'Excessive CPU overhead',
        c: 'Operational complexity and data consistency',
        d: 'Managing complexity and data consistency',
        mmr: 285,
        tags: ["polyglot", "challenges", "database"]
    },
    {
        question: 'What is the purpose of the cache-aside pattern?',
        a: 'To improve security controls',
        b: 'To reduce storage overhead',
        c: 'To load cache on-demand from data store',
        d: 'To populate cache on-demand from data store',
        mmr: 270,
        tags: ["caching", "patterns", "performance"]
    },
    {
        question: 'What is the primary benefit of observability over monitoring?',
        a: 'Reduced operational costs',
        b: 'Improved system performance',
        c: 'Understanding system behavior from outputs',
        d: 'Comprehending system behavior from outputs',
        mmr: 280,
        tags: ["observability", "monitoring", "operations"]
    }
];

export default seniorDevQuestions;
