const seniorDevQuestions: {setup: string; question: string; a: string; b: string; c: string; d: string; e:string; f: string; mmr: number; tags: string[]; explanation: string}[] = [
    {
        setup: 'A team is modelling a claims system and keeps naming classes after database tables.',
        question: 'What is the primary goal of Domain-Driven Design?',
        a: 'To optimize database performance and queries',
        b: 'To choose a persistence technology early',
        c: 'To align software design with business domain',
        d: 'To model software around core business concepts',
        e: 'To guarantee faster deployment cycles',
        f: 'To eliminate the need for QA testing',
        mmr: 250,
        tags: ["System Architecture & Design Patterns"],
        explanation: 'The code is meant to use the words the business uses, so a conversation about claims is a ' +
            'conversation about the model rather than a translation exercise. Naming classes after tables is the ' +
            'symptom in the scenario: the schema has become the model. The near miss says the same thing in terms of ' +
            'core concepts. Nothing about the approach promises speed or fewer defects.'
    },
    {
        setup: 'An architect cites CAP to justify dropping consistency permanently.',
        question: 'What is the main trade-off in the CAP theorem?',
        a: 'Performance versus security concerns in systems',
        b: 'Read throughput versus total storage cost',
        c: 'Two of consistency, availability and partition tolerance',
        d: 'In network partitions, choose between consistency and availability',
        e: 'Bandwidth versus available storage capacity',
        f: 'Cost versus user experience',
        mmr: 280,
        tags: ["Distributed Systems & Scalability"],
        explanation: 'The standard formulation names three properties and says you cannot have all three. The near ' +
            'miss sharpens it into the version worth carrying: the choice only arises during a partition, and the ' +
            'rest of the time a system can be both consistent and available. That is what the scenario gets wrong, ' +
            'because dropping consistency permanently pays the cost of a partition that is not currently happening.'
    },
    {
        setup: 'Two teams both have a Customer class and neither means quite the same thing by it.',
        question: 'What is the purpose of bounded contexts in DDD?',
        a: 'To limit database connection pools and resources',
        b: 'To cap how many services one team may own',
        c: 'To define clear boundaries for each domain model',
        d: 'To separate different business domains with explicit boundaries',
        e: 'To limit the number of microservices',
        f: 'To define network security boundaries',
        mmr: 270,
        tags: ["System Architecture & Design Patterns"],
        explanation: 'A term means one thing inside a context and something else outside it, and the boundary is where ' +
            'that shift is made explicit rather than argued about. The scenario is the normal case, not a defect: sales ' +
            'and billing genuinely mean different things by customer. The near miss states the separation. Boundaries ' +
            'often become service boundaries, which is a consequence rather than the purpose.'
    },
    {
        setup: 'An order flow can be driven by one coordinating service or by services reacting to events.',
        question: 'What is the difference between orchestration and choreography in microservices?',
        a: 'Orchestration provides better performance characteristics',
        b: 'Choreography requires a dedicated message broker',
        c: 'Orchestration has central control, choreography uses event-driven coordination',
        d: 'Orchestration uses coordinator, choreography relies on decentralized events',
        e: 'Orchestration requires a database, choreography does not',
        f: 'Orchestration is synchronous, choreography is purely manual',
        mmr: 290,
        tags: ["Microservices & Service Communication", "Integration & Messaging"],
        explanation: 'Where the process lives is the difference: in one place you can read, or spread across the ' +
            'reactions of many services. Orchestration is easier to understand and change and puts one service in ' +
            'everyone\'s path. Choreography couples less and makes the overall flow something no single file describes, ' +
            'which is what makes it hard to debug.'
    },
    {
        setup: 'An auditor asks how an account reached its current balance, not just what it is.',
        question: 'What is the primary benefit of event sourcing?',
        a: 'Significantly faster query performance overall',
        b: 'A smaller database than storing current state',
        c: 'Complete audit trail and state rebuilding',
        d: 'Immutable history allowing temporal queries and replay',
        e: 'It completely eliminates database locks',
        f: 'It reduces the complexity of data querying',
        mmr: 285,
        tags: ["Data Management & Persistence", "System Architecture & Design Patterns"],
        explanation: 'Nothing is overwritten, so the history is the data and the auditor\'s question is answerable by ' +
            'construction. The near miss adds what that history enables, replay and queries about the past. Note the ' +
            'costs, since option f claims the opposite of one: querying gets harder, not easier, and storage grows ' +
            'rather than shrinking.'
    },
    {
        setup: 'A twelve-year-old system must be replaced without a period where nothing works.',
        question: 'What is the strangler pattern used for?',
        a: 'Optimizing system performance metrics',
        b: 'Hardening a legacy system against attack',
        c: 'Migrating legacy systems gradually',
        d: 'Replacing old systems piece by piece',
        e: 'Shutting down rogue processes automatically',
        f: 'Limiting network traffic from malicious IPs',
        mmr: 275,
        tags: ["System Architecture & Design Patterns", "Deployment & Operations (DevOps)"],
        explanation: 'A facade routes each capability to whichever system owns it now, and capabilities move across one ' +
            'at a time until the old system has nothing left to serve. Every step ships and every step is reversible, ' +
            'which is what a big-bang rewrite cannot offer. The near miss states the same incremental idea in plainer ' +
            'terms.'
    },
    {
        setup: 'An order spans payment, inventory and shipping, and no shared transaction covers all three.',
        question: 'What is the main purpose of the saga pattern?',
        a: 'To improve read performance significantly',
        b: 'To reduce the latency of each service call',
        c: 'To manage distributed transactions with compensating actions',
        d: 'To coordinate long-running business processes across services',
        e: 'To aggregate logs from multiple services',
        f: 'To provide real-time user metrics',
        mmr: 295,
        tags: ["Distributed Systems & Scalability", "Microservices & Service Communication"],
        explanation: 'Each step commits for real and a failure later is undone by compensating actions rather than by ' +
            'rollback, because there is no transaction spanning the services. The consequence to design for is that ' +
            'other users can observe the intermediate states. The near miss frames it as coordinating a long-running ' +
            'process, which is the same shape from further out.'
    },
    {
        setup: 'A component works only if configure is called before start, and nothing enforces it.',
        question: 'What is temporal coupling in software design?',
        a: 'Time-based operation scheduling requirements',
        b: 'A dependency on the system clock being accurate',
        c: 'When operation order creates hidden dependencies',
        d: 'When execution sequence creates implicit dependencies',
        e: 'When systems share the same database clock',
        f: 'When deployment times are strictly synchronized',
        mmr: 265,
        tags: ["System Architecture & Design Patterns"],
        explanation: 'The requirement is real and invisible: the type system says nothing about it, so the only way to ' +
            'learn the rule is to break it. The near miss names the implicitness. The usual fix is to make the order ' +
            'impossible to get wrong, by having the constructor take what it needs or by returning a different type ' +
            'once configured.'
    },
    {
        setup: 'Five nodes must agree on one value while messages are being lost and delayed.',
        question: 'What is the primary challenge with distributed consensus algorithms?',
        a: 'Managing network bandwidth efficiently overall',
        b: 'Storing the log on every participating node',
        c: 'Maintaining agreement in presence of failures and network partitions',
        d: 'Achieving consistency while tolerating node failures',
        e: 'They require excessive disk space on all nodes',
        f: 'They cannot work over wireless networks',
        mmr: 300,
        tags: ["Distributed Systems & Scalability"],
        explanation: 'Agreement is easy when everything works, and the whole difficulty is agreeing while participants ' +
            'fail and the network misbehaves. That is why the algorithms are subtle and why nobody should write one. ' +
            'The near miss states the same tension. The practical cost is latency: a majority has to be reached before ' +
            'anything is decided.'
    },
    {
        setup: 'A service writes a row and publishes an event, and a crash between them loses the event.',
        question: 'What is the purpose of the outbox pattern?',
        a: 'To store application logs permanently',
        b: 'To cache outbound API calls for replay',
        c: 'To publish events reliably across services',
        d: 'To atomically update database and publish events',
        e: 'To store email notifications offline',
        f: 'To backup database schemas hourly',
        mmr: 285,
        tags: ["Data Management & Persistence", "Resilience & Reliability", "Integration & Messaging"],
        explanation: 'The event is written to a table in the same transaction as the data, so either both happen or ' +
            'neither, and a separate process publishes from that table afterwards. That removes the gap in the ' +
            'scenario, which is a dual-write problem. The near miss names the atomicity. The consumer must tolerate ' +
            'duplicates, since the publisher can crash after sending and before marking.'
    },
    {
        setup: 'Two people open the same record in a web form and both save an hour later.',
        question: 'What is the main difference between pessimistic and optimistic offline locking?',
        a: 'Their performance characteristics differ',
        b: 'The database engine each one requires',
        c: 'When each approach detects the conflict',
        d: 'Pessimistic locks immediately, optimistic checks at commit',
        e: 'Pessimistic assumes network works, optimistic assumes failure',
        f: 'Pessimistic uses TCP, optimistic uses UDP',
        mmr: 270,
        tags: ["Data Management & Persistence", "Distributed Systems & Scalability"],
        explanation: 'Timing is the whole difference: warn the second person before they start, or let them work and ' +
            'disappoint them at save. Offline means the lock spans several requests, so the application holds it rather ' +
            'than the database, and a pessimistic lock needs an expiry or a closed tab holds the record forever. The ' +
            'near miss states when each intervenes.'
    },
    {
        setup: 'Business rules import the database driver, and testing them needs a live database.',
        question: 'What is the primary benefit of hexagonal architecture?',
        a: 'Improved system performance characteristics',
        b: 'A smaller number of deployable artefacts',
        c: 'Isolates business logic from external dependencies',
        d: 'Enables testing without external systems',
        e: 'It forces the use of six different components',
        f: 'It ensures maximum database throughput',
        mmr: 275,
        tags: ["System Architecture & Design Patterns"],
        explanation: 'The core declares the ports it needs and adapters implement them, so the database, the queue and ' +
            'the web framework all become replaceable details outside the business rules. The near miss names testing, ' +
            'which is the benefit people feel first and a consequence of the isolation. The hexagon is a drawing ' +
            'convention and has nothing to do with six of anything.'
    },
    {
        setup: 'A producer emits events faster than the consumer can handle and queues grow without bound.',
        question: 'What is back-pressure in reactive systems?',
        a: 'Database load management techniques',
        b: 'A limit on how much CPU a stream may use',
        c: 'Flow control mechanism to prevent overwhelming consumers',
        d: 'Signaling mechanism when consumers cannot keep up',
        e: 'It compresses data over slow networks',
        f: 'It forces synchronous execution of threads',
        mmr: 280,
        tags: ["Resilience & Reliability", "Observability & Performance"],
        explanation: 'The consumer tells the producer to slow down, so the constraint travels upstream instead of ' +
            'accumulating as an unbounded buffer that eventually exhausts memory. The near miss names the signalling. ' +
            'Without it the only options are dropping data or falling over, which is why the mechanism is part of the ' +
            'reactive streams contract rather than an optimisation.'
    },
    {
        setup: 'An order and its line items must obey a rule that no single line item can check alone.',
        question: 'What is the main purpose of aggregate roots in DDD?',
        a: 'To optimize query performance significantly',
        b: 'To reduce the number of tables in the schema',
        c: 'To enforce invariants and control access to domain entities',
        d: 'To serve as consistency boundary for entity clusters',
        e: 'To connect to root DNS servers directly',
        f: 'To provide administrative access to the database',
        mmr: 275,
        tags: ["System Architecture & Design Patterns", "Data Management & Persistence"],
        explanation: 'All changes go through the root, so the rule spanning the whole order has one place to live and ' +
            'nothing can reach inside to break it. The near miss names the consistency boundary, which is the same idea ' +
            'stated as a scope. The practical rule that follows is that you load and save an aggregate whole, and ' +
            'reference other aggregates by identity rather than by object.'
    },
    {
        setup: 'A service answers each request in 40 milliseconds and still cannot keep up with arrivals.',
        question: 'What is the difference between latency and throughput?',
        a: 'Latency measures response time specifically',
        b: 'Throughput is measured only under peak load',
        c: 'Latency is per request, throughput is per second',
        d: 'Latency measures delay, throughput measures capacity',
        e: 'Latency is for CPU, throughput is for memory',
        f: 'Latency is infinite, throughput is finite',
        mmr: 260,
        tags: ["Observability & Performance"],
        explanation: 'They are independent, which is exactly the scenario: fast individual responses say nothing about ' +
            'how many can be in flight at once. Adding concurrency raises throughput and often raises latency with it, ' +
            'through queuing. The near miss states the same pair as delay against capacity, which is the version worth ' +
            'remembering when someone reports a system as fast.'
    },
    {
        setup: 'A user updates their profile and an immediate read from another region shows the old value.',
        question: 'What is the primary challenge with eventual consistency?',
        a: 'Performance degradation issues in systems',
        b: 'The extra bandwidth replication consumes',
        c: 'Handling temporary inconsistency in application logic',
        d: 'Designing applications tolerant of stale data',
        e: 'Eliminating network latency entirely',
        f: 'Preventing users from making read requests',
        mmr: 285,
        tags: ["Distributed Systems & Scalability", "Data Management & Persistence"],
        explanation: 'The difficulty lands in the application rather than the database: somebody has to decide what the ' +
            'interface shows while the replicas disagree, and read-your-own-writes is the case users notice first. The ' +
            'near miss names the design obligation. Eventual consistency buys availability and latency, and the price ' +
            'is paid in logic you would not otherwise write.'
    },
    {
        setup: 'A legacy billing API uses terms and structures your domain model deliberately avoids.',
        question: 'What is the purpose of the anti-corruption layer pattern?',
        a: 'To detect software bugs systematically',
        b: 'To authenticate calls to an external system',
        c: 'To translate between different domain models',
        d: 'To protect domain model from external system influences',
        e: 'To encrypt passwords before database insertion',
        f: 'To block SQL injection attacks automatically',
        mmr: 280,
        tags: ["System Architecture & Design Patterns", "Integration & Messaging"],
        explanation: 'Translation happens at the boundary, so the foreign model stops at the edge and your domain keeps ' +
            'its own language. The near miss names the protection that translation provides. Corruption here means ' +
            'conceptual corruption rather than security: the risk is that the other system\'s ideas leak in and quietly ' +
            'become yours.'
    },
    {
        setup: 'Your write model is carefully normalised and every read needs a wide denormalised shape.',
        question: 'What is the main advantage of CQRS?',
        a: 'Simpler codebase structure overall',
        b: 'A single model that serves both sides well',
        c: 'Optimized read and write models separately',
        d: 'Independent scaling of queries and commands',
        e: 'It automatically generates REST endpoints',
        f: 'It removes the need for object-relational mapping',
        mmr: 290,
        tags: ["System Architecture & Design Patterns", "Data Management & Persistence"],
        explanation: 'One model forced to serve both sides compromises both, and separating them lets each be shaped ' +
            'for its own job. The near miss adds independent scaling, which follows once the two sides are distinct. ' +
            'The cost is what option a denies: two models are more code, plus the synchronisation between them, which ' +
            'is why this is not a default.'
    },
    {
        setup: 'One slow downstream dependency exhausts the shared thread pool and every endpoint stops responding.',
        question: 'What is the bulkhead pattern in microservices?',
        a: 'A comprehensive testing strategy approach',
        b: 'A way to deploy services in isolated clusters',
        c: 'Isolating resources to prevent cascading failures',
        d: 'Partitioning resources to contain failures',
        e: 'Combining all services into a single monolith',
        f: 'Storing backups on redundant tape drives',
        mmr: 285,
        tags: ["Resilience & Reliability", "Microservices & Service Communication"],
        explanation: 'Separate pools per dependency mean the slow one can exhaust its own allocation and nothing else, ' +
            'which is exactly the failure in the scenario. The name is from ship compartments, where a breach floods ' +
            'one section rather than the hull. The near miss names the partitioning. It pairs naturally with a circuit ' +
            'breaker, which stops calling the failing dependency at all.'
    },
    {
        setup: 'A checkout request crosses nine services and nobody can say which one is slow.',
        question: 'What is the primary purpose of distributed tracing?',
        a: 'To log application errors comprehensively',
        b: 'To record how much disk each service uses',
        c: 'To track requests across service boundaries',
        d: 'To correlate requests across distributed systems',
        e: 'To identify physical wire locations in data centers',
        f: 'To backup user data incrementally',
        mmr: 275,
        tags: ["Observability & Performance"],
        explanation: 'One request carries an identifier through every hop, so the timings can be assembled into a ' +
            'single picture, which is the only thing here that answers which of the nine. Metrics give each service\'s ' +
            'aggregate latency and cannot attribute this request; logs hold the detail with no thread connecting them. ' +
            'The near miss names the correlation that makes it work.'
    },
    {
        setup: 'Each service owns its database and a report needs data from four of them.',
        question: 'What is the main challenge with microservices data management?',
        a: 'High storage costs and expenses',
        b: 'Choosing one query language for every service',
        c: 'Maintaining consistency across service databases',
        d: 'Achieving data consistency without shared databases',
        e: 'Finding database drivers for each service',
        f: 'Writing SQL queries for NoSQL databases',
        mmr: 290,
        tags: ["Microservices & Service Communication", "Data Management & Persistence"],
        explanation: 'The independence that makes services deployable separately is the same thing that removes joins ' +
            'and transactions across them, so consistency becomes an application concern solved with sagas, events and ' +
            'read models. The near miss names the missing shared database. Reaching into another service\'s database to ' +
            'avoid this is the shortcut that undoes the architecture.'
    },
    {
        setup: 'Every service needs the same TLS, retry and metrics behaviour and none should implement it.',
        question: 'What is the purpose of the sidecar pattern?',
        a: 'To improve application performance metrics',
        b: 'To run a second copy of the service for failover',
        c: 'To extend functionality without modifying main application',
        d: 'To deploy helper processes alongside main container',
        e: 'To add a caching layer in front of the service',
        f: 'To run background virus scans',
        mmr: 280,
        tags: ["Microservices & Service Communication", "Deployment & Operations (DevOps)"],
        explanation: 'A companion process ships beside the application and takes on concerns the application should not ' +
            'know about, which means one implementation serves services written in different languages. The near miss ' +
            'names the deployment shape. This is the mechanism a service mesh is built from.'
    },
    {
        setup: 'Two servers built from the same script have drifted apart after a year of patching.',
        question: 'What is the main benefit of immutable infrastructure?',
        a: 'Lower operational costs and expenses',
        b: 'Faster startup for newly created servers',
        c: 'Predictable deployments and easier rollbacks',
        d: 'Eliminates configuration drift and state management',
        e: 'It prevents any future code updates',
        f: 'It makes the hardware physically immutable',
        mmr: 270,
        tags: ["Deployment & Operations (DevOps)"],
        explanation: 'Servers are replaced rather than changed, so the running state always came from a definition ' +
            'someone can read and the drift in the scenario has no mechanism to occur. The near miss names that drift ' +
            'directly. Rollback becomes deploying the previous image, which is why predictability and reversibility ' +
            'arrive together.'
    },
    {
        setup: 'Your failover has never been exercised outside a planning document.',
        question: 'What is the primary goal of chaos engineering?',
        a: 'To deliberately break systems intentionally',
        b: 'To measure how much load the system takes',
        c: 'To proactively discover system weaknesses',
        d: 'To build confidence in system resilience',
        e: 'To reproduce an outage that already happened',
        f: 'To randomly fire employees',
        mmr: 285,
        tags: ["Resilience & Reliability"],
        explanation: 'Injecting failure under controlled conditions turns an assumption into an observation, which is ' +
            'the only way to learn whether the failover in the scenario works. The near miss names the goal, which is ' +
            'confidence rather than breakage: option a describes the method and mistakes it for the purpose. Load ' +
            'testing answers how much traffic a healthy system takes, which is a different question.'
    },
    {
        setup: 'One table is too large, and you can split it by rows or by columns.',
        question: 'What is the difference between horizontal and vertical partitioning?',
        a: 'Different performance characteristics overall',
        b: 'The storage engine each one requires',
        c: 'Horizontal splits rows, vertical splits columns',
        d: 'Horizontal shards data, vertical decomposes tables',
        e: 'Horizontal is for memory, vertical is for disk',
        f: 'Horizontal uses SQL, vertical uses NoSQL',
        mmr: 265,
        tags: ["Data Management & Persistence", "Distributed Systems & Scalability"],
        explanation: 'Rows against columns, and the reasons differ: split rows when the table has too many of them, ' +
            'split columns when a wide table mixes hot fields with rarely read ones. The near miss uses the sharding ' +
            'and decomposition vocabulary. Horizontal partitioning is what sharding generalises across machines, so ' +
            'the two ideas are often discussed together.'
    },
    {
        setup: 'A downstream service is failing and every call to it ties up a thread for thirty seconds.',
        question: 'What is the main purpose of the circuit breaker pattern?',
        a: 'To improve system performance overall',
        b: 'To retry a failed call until it succeeds',
        c: 'To prevent cascading failures by failing fast',
        d: 'To stop calling failing services temporarily',
        e: 'To spread calls across healthy replicas instead',
        f: 'To block all internet access automatically',
        mmr: 280,
        tags: ["Resilience & Reliability"],
        explanation: 'Once failures cross a threshold the breaker opens and calls fail immediately without touching the ' +
            'network, which protects your threads and gives the struggling dependency room to recover. Retrying, option ' +
            'b, is the behaviour a breaker exists to interrupt. The near miss names the temporary stop, and half-open ' +
            'probing is how it decides when to close again.'
    },
    {
        setup: 'A cached product price is updated in the database and three nodes still serve the old one.',
        question: 'What is the primary challenge with distributed caching?',
        a: 'Limited storage capacity available',
        b: 'The bandwidth used replicating cache entries',
        c: 'Cache invalidation and consistency',
        d: 'Coordinating cache updates across nodes',
        e: 'Choosing an eviction policy for each node',
        f: 'Using tape drives for fast retrieval',
        mmr: 275,
        tags: ["Distributed Systems & Scalability", "Observability & Performance"],
        explanation: 'Knowing a value has changed is easy; making every node agree that it has is the hard part, and it ' +
            'gets harder as nodes multiply. The near miss names the coordination. Eviction, option e, is a real design ' +
            'decision and a solved one: policies exist and work, whereas invalidation has no general answer, which is ' +
            'why it is the challenge people quote.'
    },
    {
        setup: 'Legacy clients need retries, timeouts and TLS added without any change to their code.',
        question: 'What is the purpose of the ambassador pattern?',
        a: 'To route network traffic efficiently',
        b: 'To store client configuration centrally',
        c: 'To offload common client connectivity tasks',
        d: 'To proxy network calls with additional functionality',
        e: 'To negotiate API contracts with third parties',
        f: 'To automatically translate languages in transit',
        mmr: 280,
        tags: ["Microservices & Service Communication", "System Architecture & Design Patterns"],
        explanation: 'A helper process sits beside the client and owns the networking concerns, so an old application ' +
            'gains modern behaviour without being touched. The near miss names the proxying. It is the client-side ' +
            'counterpart of the sidecar idea, and the reason it appears in mesh architectures is exactly the scenario: ' +
            'code you cannot or should not modify.'
    },
    {
        setup: 'One service stores documents, another a social graph, and both currently use the same relational database.',
        question: 'What is the main benefit of polyglot persistence?',
        a: 'Simpler system architecture design',
        b: 'One backup procedure for every service',
        c: 'Using optimal database for each service need',
        d: 'Matching storage technology to data characteristics',
        e: 'Letting each team pick whichever tool is newest',
        f: 'Storing data on floppy disks exclusively',
        mmr: 275,
        tags: ["Data Management & Persistence", "Microservices & Service Communication"],
        explanation: 'A graph query on relational tables and a document forced into columns are both fighting the ' +
            'engine, and letting each service choose removes that fight. The near miss names the matching. Option e is ' +
            'the failure mode rather than the benefit, since every additional engine is one more thing to operate, ' +
            'back up and hire for, which is what makes this a deliberate trade.'
    },
    {
        setup: 'Six services have each hand-rolled retries, mutual TLS and tracing in their own code.',
        question: 'What is the primary purpose of service mesh?',
        a: 'To store service data permanently',
        b: 'To deploy services on a shared cluster',
        c: 'To manage communication between services',
        d: 'To provide infrastructure for inter-service networking',
        e: 'To publish one shared library every service imports',
        f: 'To block internal network traffic completely',
        mmr: 290,
        tags: ["Microservices & Service Communication", "Deployment & Operations (DevOps)"],
        explanation: 'The behaviour moves out of application code into the infrastructure, so it is consistent across ' +
            'services and changing it does not mean a redeploy of each. The near miss names the layer. A shared ' +
            'library, option e, is the closest alternative and the one most teams try first: it works and still ' +
            'requires every service to upgrade, which is where consistency quietly breaks.'
    },
    {
        setup: 'An order fails to ship and the cause is spread across four services reacting to events.',
        question: 'What is the main challenge with event-driven architecture?',
        a: 'Performance degradation issues frequently',
        b: 'The cost of running a message broker',
        c: 'Debugging and tracing event flows',
        d: 'Understanding system behavior from events',
        e: 'Guaranteeing that events arrive in order',
        f: 'Writing SQL for event streams',
        mmr: 285,
        tags: ["System Architecture & Design Patterns", "Observability & Performance"],
        explanation: 'No single file describes the flow, so understanding what happened means reconstructing it from ' +
            'what each service did, which is the scenario. The near miss states the same difficulty as comprehension. ' +
            'Ordering, option e, is a genuine problem and a narrower one with known answers such as partition keys; the ' +
            'comprehension problem is the one that never fully goes away.'
    },
    {
        setup: 'A service is briefly unavailable and every client retries immediately, all at once.',
        question: 'What is the purpose of the retry pattern with exponential backoff?',
        a: 'To improve system performance overall',
        b: 'To keep the connection open between attempts',
        c: 'To handle transient failures without overwhelming services',
        d: 'To recover from temporary failures gracefully',
        e: 'To give up after the very first failure',
        f: 'To infinitely retry without limits',
        mmr: 270,
        tags: ["Resilience & Reliability"],
        explanation: 'Retrying handles the blip; backing off stops the retries becoming the outage, which is exactly ' +
            'the pile-on in the scenario. Add jitter, or synchronised clients back off together and arrive together ' +
            'anyway. The near miss names the recovery without the restraint, and option f names the failure: retries ' +
            'need a cap, and ideally a circuit breaker above them.'
    },
    {
        setup: 'One team waits for alerts and another watches trends to catch problems before they page.',
        question: 'What is the main difference between reactive and proactive monitoring?',
        a: 'Different cost structures associated',
        b: 'The number of dashboards each approach needs',
        c: 'Reactive responds to issues, proactive predicts them',
        d: 'Reactive waits for alerts, proactive anticipates problems',
        e: 'Reactive uses more CPU, proactive uses more memory',
        f: 'Reactive is for testing, proactive is for production',
        mmr: 265,
        tags: ["Observability & Performance", "Deployment & Operations (DevOps)"],
        explanation: 'When you find out is the difference. Reactive monitoring is necessary and cannot be the whole ' +
            'strategy, because it can only tell you about failures somebody already predicted well enough to alert on. ' +
            'The near miss says the same. Proactive work is where capacity trends and error-budget burn rates live, ' +
            'and neither replaces the other.'
    },
    {
        setup: 'A half-finished feature is merged to main and must not be visible to users yet.',
        question: 'What is the primary benefit of feature toggles?',
        a: 'Improved system performance characteristics',
        b: 'Fewer merge conflicts on long-lived branches',
        c: 'Decoupling deployment from release',
        d: 'Enabling gradual feature rollouts and A/B testing',
        e: 'Making code run 10x faster automatically',
        f: 'Completely eliminating bugs',
        mmr: 270,
        tags: ["Deployment & Operations (DevOps)"],
        explanation: 'Shipping the code and turning it on become two separate decisions, which is what lets the ' +
            'scenario work at all. The near miss names what that separation then enables. Option b is a real secondary ' +
            'benefit and the reason toggles pair with trunk-based development. The cost is that toggles accumulate: ' +
            'removal lags addition, and each live one is another path through the code.'
    },
    {
        setup: 'A payment provider exposes an interface your code cannot call directly.',
        question: 'What is the main purpose of the adapter pattern in integration?',
        a: 'To improve integration speed significantly',
        b: 'To retry calls the provider rejects',
        c: 'To make incompatible interfaces work together',
        d: 'To convert one interface to match another',
        e: 'To simplify a complex subsystem behind one call',
        f: 'To supply power to the database',
        mmr: 260,
        tags: ["Integration & Messaging", "System Architecture & Design Patterns"],
        explanation: 'Translation at the boundary, with neither side changing. The near miss states the conversion. ' +
            'Option e is the Facade, which is the neighbour most often confused with this: a facade simplifies ' +
            'something complex, an adapter reconciles something incompatible, and only the adapter exists because two ' +
            'parties disagree about the shape.'
    },
    {
        setup: 'A field must be renamed in a message format that three consumers already read.',
        question: 'What is the primary challenge with schema evolution?',
        a: 'Performance degradation issues frequently',
        b: 'Storing several copies of the same data',
        c: 'Maintaining backward and forward compatibility',
        d: 'Supporting multiple schema versions simultaneously',
        e: 'Choosing a serialisation format at the start',
        f: 'Deleting old columns as quickly as possible',
        mmr: 280,
        tags: ["Data Management & Persistence"],
        explanation: 'Old readers must cope with new data and new readers with old data, because you cannot upgrade ' +
            'everything at once. That is why the safe changes are additive and the rename in the scenario is usually ' +
            'done as add, migrate, then remove. The near miss names the coexistence. Option f describes the impatience ' +
            'that breaks it.'
    },
    {
        setup: 'A customer reports an error and the logs of nine services have no shared thread between them.',
        question: 'What is the purpose of correlation IDs?',
        a: 'To improve request performance metrics',
        b: 'To identify which customer made the request',
        c: 'To trace requests across distributed systems',
        d: 'To link related operations in distributed flows',
        e: 'To encrypt data in transit',
        f: 'To compress log files automatically',
        mmr: 270,
        tags: ["Observability & Performance", "Distributed Systems & Scalability"],
        explanation: 'One identifier generated at the edge and passed down every call turns nine unrelated log streams ' +
            'into one story. The near miss names the linking. The discipline it requires is total: any service that ' +
            'drops the header breaks the chain from that point on, which is a large part of why this is handled by ' +
            'shared middleware rather than by each team.'
    },
    {
        setup: 'Your pipeline proves every change releasable and then waits for someone to press deploy.',
        question: 'What is the main benefit of continuous deployment over continuous delivery?',
        a: 'Enhanced testing capabilities significantly',
        b: 'Fewer environments to keep in sync',
        c: 'Automated production releases without manual approval',
        d: 'Every commit goes to production automatically',
        e: 'It completely bypasses QA testing',
        f: 'It ensures perfect code quality',
        mmr: 275,
        tags: ["Deployment & Operations (DevOps)"],
        explanation: 'The scenario is continuous delivery; removing the click is what makes it deployment. The near ' +
            'miss states the consequence. The gain is smaller batches and faster feedback, and the demand is real: ' +
            'without strong automated verification, removing the human means removing the last check, which is what ' +
            'option e mistakes for the point.'
    },
    {
        setup: 'A dashboard aggregate takes nine seconds and is read hundreds of times an hour.',
        question: 'What is the primary purpose of the materialized view pattern?',
        a: 'To reduce storage overhead significantly',
        b: 'To restrict which columns a reader may see',
        c: 'To pre-compute and cache query results',
        d: 'To store denormalized read-optimized data',
        e: 'To compute the result freshly on every read',
        f: 'To hide data from unauthorized users',
        mmr: 275,
        tags: ["Data Management & Persistence", "Observability & Performance"],
        explanation: 'The cost moves from read time to refresh time, so the nine seconds is paid on a schedule instead ' +
            'of per viewer. The near miss names the shape of what gets stored. The decision that comes with it is ' +
            'staleness: how old an answer the dashboard can accept sets the refresh interval. Option e describes an ' +
            'ordinary view, the thing this is defined against.'
    },
    {
        setup: 'A process takes a lock in Redis, then crashes before releasing it.',
        question: 'What is the main challenge with distributed locks?',
        a: 'High performance overhead consistently',
        b: 'Keeping the lock table small enough to scan',
        c: 'Handling lock holder failures and deadlocks',
        d: 'Ensuring lock safety across network partitions',
        e: 'Choosing a naming convention for lock keys',
        f: 'Storing lock files on floppy disks',
        mmr: 290,
        tags: ["Distributed Systems & Scalability", "Resilience & Reliability"],
        explanation: 'A local lock is released when the process dies and a distributed one is not, which forces a lease ' +
            'with an expiry, and an expiry introduces the possibility that the holder is still working when the lock ' +
            'expires. The near miss names safety under partition, the same problem from the network side. This is why ' +
            'correct distributed locking is genuinely hard rather than fiddly.'
    },
    {
        setup: 'A mobile screen needs data from five services and makes five round trips to build it.',
        question: 'What is the purpose of the gateway aggregation pattern?',
        a: 'To store aggregated data permanently',
        b: 'To hold each service response in a shared cache',
        c: 'To aggregate multiple service calls into single request',
        d: 'To reduce client-server round trips',
        e: 'To store data physically closer to the user',
        f: 'To encrypt data at rest',
        mmr: 280,
        tags: ["Microservices & Service Communication", "Observability & Performance"],
        explanation: 'The gateway makes the five calls on the fast internal network and returns one response, which ' +
            'matters most where the client link is slow and high-latency. The near miss names the saving. The cost is ' +
            'that the gateway now knows about five services and becomes something every team must coordinate through ' +
            'when their contracts change.'
    },
    {
        setup: 'A release must be reversible within seconds if anything goes wrong.',
        question: 'What is the primary benefit of blue-green deployment?',
        a: 'Reduced infrastructure costs significantly',
        b: 'Testing the new version with real user traffic first',
        c: 'Zero-downtime deployments with instant rollback',
        d: 'Switch traffic between environments instantly',
        e: 'Running both versions permanently side by side',
        f: 'Deploying code to the ocean floor',
        mmr: 270,
        tags: ["Deployment & Operations (DevOps)"],
        explanation: 'Two complete environments and a traffic switch, so going back is another switch rather than a ' +
            'redeploy. The near miss names the mechanism. Option b is canary releasing, the neighbouring technique with ' +
            'the opposite emphasis: canary limits blast radius and takes longer, blue-green moves everyone at once and ' +
            'reverses instantly. The cost here is running two full environments.'
    },
    {
        setup: 'A workflow must pass a 200 megabyte video between steps and the broker caps messages at one.',
        question: 'What is the main purpose of the claims check pattern?',
        a: 'To validate user claims and permissions',
        b: 'To split a large message into ordered chunks',
        c: 'To handle large messages by storing payload separately',
        d: 'To reduce message size with external storage',
        e: 'To compress the payload before it is sent',
        f: 'To delete messages immediately',
        mmr: 285,
        tags: ["Integration & Messaging", "System Architecture & Design Patterns"],
        explanation: 'The payload goes to storage and the message carries a reference, like a coat-check ticket, so the ' +
            'broker moves bytes it can handle. The near miss names the size reduction. Options b and e are the ' +
            'plausible alternatives and both still push the whole payload through the broker, which is the constraint ' +
            'being worked around.'
    },
    {
        setup: 'A coordinator asks three databases to prepare, then dies before telling them to commit.',
        question: 'What is the primary challenge with two-phase commit?',
        a: 'High storage overhead and costs',
        b: 'The extra network round trips it requires',
        c: 'Coordinator failure and resource locking',
        d: 'Blocking behavior reducing availability',
        e: 'Keeping the participants on the same version',
        f: 'It requires a specialized hardware token',
        mmr: 295,
        tags: ["Distributed Systems & Scalability", "Resilience & Reliability"],
        explanation: 'Prepared participants hold their locks and wait, and they cannot safely decide alone, so a dead ' +
            'coordinator blocks them indefinitely. That is the scenario and it is why the protocol is called blocking. ' +
            'The near miss names the availability cost. Sagas exist to avoid exactly this by never holding anything ' +
            'across services.'
    },
    {
        setup: 'A queue is backing up and one consumer cannot keep pace with arrivals.',
        question: 'What is the purpose of the competing consumers pattern?',
        a: 'To reduce operational costs significantly',
        b: 'To deliver every message to every consumer',
        c: 'To enable parallel message processing',
        d: 'To scale message consumption horizontally',
        e: 'To guarantee messages are processed in order',
        f: 'To reduce the number of messages sent',
        mmr: 275,
        tags: ["Integration & Messaging", "Distributed Systems & Scalability"],
        explanation: 'Several consumers read the same queue and each message goes to one of them, so throughput grows ' +
            'with consumer count. The near miss names the scaling. Two contrasts matter: option b is publish and ' +
            'subscribe, where everyone gets a copy, and option e is what this pattern gives up, since parallel ' +
            'consumers cannot preserve a global order.'
    },
    {
        setup: 'Two services share one database and a schema change for one breaks the other.',
        question: 'What is the main benefit of the database per service pattern?',
        a: 'Simpler query operations and logic',
        b: 'One schema migration for the whole system',
        c: 'Service independence and loose coupling',
        d: 'Each service owns its data model',
        e: 'Fewer database instances to operate',
        f: 'There is only one database password to remember',
        mmr: 280,
        tags: ["Data Management & Persistence", "Microservices & Service Communication"],
        explanation: 'A shared database is a shared contract, so it couples services exactly as tightly as a shared ' +
            'class would, which is the scenario. Owning the store restores the independent deployment the architecture ' +
            'was for. The near miss names that ownership. The bill arrives on the read side, since cross-service ' +
            'queries and transactions no longer exist, which is what option a has backwards.'
    },
    {
        setup: 'Five identical instances run a nightly job and it must execute exactly once.',
        question: 'What is the primary purpose of the leader election pattern?',
        a: 'To improve system performance overall',
        b: 'To share the work evenly between instances',
        c: 'To coordinate distributed tasks with single coordinator',
        d: 'To designate one node as active coordinator',
        e: 'To restart whichever instance is unhealthy',
        f: 'To randomly assign tasks to users',
        mmr: 290,
        tags: ["Distributed Systems & Scalability", "System Architecture & Design Patterns"],
        explanation: 'The instances agree on one of themselves to act, so work that must happen once happens once, and ' +
            'when the leader dies the rest elect another. The near miss names the designation. The subtlety is that the ' +
            'old leader may not know it has been replaced, so the work itself should tolerate two leaders briefly ' +
            'rather than assume the election is instantaneous.'
    },
    {
        setup: 'A client limited to 100 requests a minute reaches four instances that each count separately.',
        question: 'What is the main challenge with distributed rate limiting?',
        a: 'High storage overhead consistently',
        b: 'Choosing the length of the counting window',
        c: 'Synchronizing counters across nodes',
        d: 'Maintaining accurate counts without central state',
        e: 'Deciding which status code to return',
        f: 'Finding a fast enough abacus',
        mmr: 285,
        tags: ["Distributed Systems & Scalability", "Resilience & Reliability"],
        explanation: 'Four independent counters mean the real limit is four hundred, which is the scenario. Sharing one ' +
            'counter fixes the accuracy and adds a network hop to every request, so implementations trade exactness for ' +
            'latency by syncing periodically or dividing the quota. The near miss names that tension. The window and ' +
            'the status code are real decisions and neither is the hard part.'
    },
    {
        setup: 'A queue mixes password resets with monthly report generation and resets are waiting behind reports.',
        question: 'What is the purpose of the priority queue pattern?',
        a: 'To reduce message latency significantly',
        b: 'To hold messages until a consumer is free',
        c: 'To process high-priority messages first',
        d: 'To order messages by importance',
        e: 'To retry failed messages ahead of new ones',
        f: 'To ignore low-priority users entirely',
        mmr: 270,
        tags: ["Integration & Messaging", "System Architecture & Design Patterns"],
        explanation: 'Urgent work overtakes bulk work rather than queueing behind it, which is what the scenario needs. ' +
            'The near miss names the ordering. The failure to design against is starvation: if high-priority messages ' +
            'never stop arriving, the low-priority ones never run, so most implementations reserve some capacity or ' +
            'age messages upward over time.'
    },
    {
        setup: 'A service works on a developer machine and fails in production with a missing library.',
        question: 'What is the primary benefit of containerization for microservices?',
        a: 'Reduced infrastructure costs significantly',
        b: 'Faster execution than running on the host',
        c: 'Consistent environments and dependency isolation',
        d: 'Package dependencies with application',
        e: 'It makes the code run on bare metal faster',
        f: 'It removes the need for an operating system',
        mmr: 265,
        tags: ["Deployment & Operations (DevOps)", "Microservices & Service Communication"],
        explanation: 'The environment travels with the code, so the thing that was tested is the thing that runs, which ' +
            'removes the scenario entirely. Isolation is the second half and it is what lets services with conflicting ' +
            'dependencies share a host. The near miss names the packaging. Containers share the host kernel, so option ' +
            'f is wrong about the one fact that distinguishes them from virtual machines.'
    },
    {
        setup: 'A multi-step workflow must survive a step failing halfway and resume without duplicating work.',
        question: 'What is the main purpose of the scheduler agent supervisor pattern?',
        a: 'To monitor system performance metrics',
        b: 'To queue workflow steps until resources free up',
        c: 'To coordinate distributed workflow steps',
        d: 'To manage resilient distributed workflows',
        e: 'To run workflow steps on a fixed timetable',
        f: 'To replace the operating system scheduler',
        mmr: 295,
        tags: ["System Architecture & Design Patterns", "Distributed Systems & Scalability", "Resilience & Reliability"],
        explanation: 'Three roles: the scheduler drives the steps, agents perform them against remote services, and the ' +
            'supervisor watches for steps that failed or stalled and decides to retry or compensate. That separation is ' +
            'what makes recovery a designed behaviour rather than an afterthought. The near miss names the resilience. ' +
            'The word scheduler here means workflow coordination, not a timetable.'
    },
    {
        setup: 'A function that has not run for twenty minutes takes two seconds to answer its next request.',
        question: 'What is the primary challenge with serverless architectures?',
        a: 'Complex security issues consistently',
        b: 'Paying for capacity that sits idle',
        c: 'Cold starts and state management',
        d: 'Initialization latency and statelessness constraints',
        e: 'There are literally no servers involved',
        f: 'They require you to physically insert a coin',
        mmr: 280,
        tags: ["Deployment & Operations (DevOps)", "Observability & Performance"],
        explanation: 'Scaling to zero is the selling point and the cold start is its direct cost, which is the ' +
            'scenario. Statelessness is the other constraint: nothing survives between invocations, so any state has to ' +
            'live elsewhere and be fetched. The near miss names both. Option b describes the problem serverless solves, ' +
            'since idle capacity is exactly what you stop paying for.'
    },
    {
        setup: 'An upload must be validated, resized, watermarked and stored, each step independent of the others.',
        question: 'What is the purpose of the pipes and filters pattern?',
        a: 'To improve processing performance significantly',
        b: 'To let each stage choose which stage runs next',
        c: 'To process data through series of transformations',
        d: 'To compose processing pipelines from reusable components',
        e: 'To filter out unwanted IP addresses',
        f: 'To pipe data into a black hole',
        mmr: 270,
        tags: ["System Architecture & Design Patterns", "Integration & Messaging"],
        explanation: 'Each stage knows only its input and its output, so stages can be reordered, reused and tested ' +
            'alone and the pipeline is assembled from outside. The near miss names the composition that follows. ' +
            'Option b is Chain of Responsibility, where stages route; here nothing routes and everything flows through. ' +
            'Unix pipelines are the canonical example.'
    },
    {
        setup: 'A regulator asks you to show the state of an account as it stood on a date last year.',
        question: 'What is the main benefit of the event sourcing pattern?',
        a: 'Simpler query operations and logic',
        b: 'A smaller store than keeping current state',
        c: 'Complete audit trail and temporal queries',
        d: 'Rebuild state from event history',
        e: 'Every read is answered without computation',
        f: 'Print out events on paper',
        mmr: 290,
        tags: ["Data Management & Persistence", "System Architecture & Design Patterns"],
        explanation: 'Because the events are kept and state is a fold over them, any past moment is reachable by ' +
            'folding up to that point, which answers the regulator directly. The near miss names the rebuild. The costs ' +
            'run opposite to options a, b and e: querying is harder, storage grows, and current state usually needs a ' +
            'projection maintained alongside.'
    },
    {
        setup: 'A client needs to upload a large file and routing the bytes through your API is wasteful.',
        question: 'What is the primary purpose of the valet key pattern?',
        a: 'To authenticate system users securely',
        b: 'To stream the upload through the application',
        c: 'To provide limited direct access to resources',
        d: 'To generate time-limited access tokens',
        e: 'To grant the client permanent storage credentials',
        f: 'To give full admin access to everyone',
        mmr: 280,
        tags: ["System Architecture & Design Patterns", "Integration & Messaging"],
        explanation: 'The application issues a narrow, expiring credential and the client talks to storage directly, so ' +
            'your service never handles the bytes. The near miss names the token. The two limits are what make it safe ' +
            'and are what options e and f each remove: scope it to one object and one operation, and give it a short ' +
            'life, because a leaked key cannot be recalled.'
    },
    {
        setup: 'A write succeeds and a query against a secondary index still returns the previous value.',
        question: 'What is the main challenge with global secondary indexes?',
        a: 'Poor query performance frequently',
        b: 'Choosing which attributes to project into them',
        c: 'Eventual consistency and additional cost',
        d: 'Maintaining consistency with base table',
        e: 'Limiting how many indexes a table may have',
        f: 'Moving the database physically',
        mmr: 275,
        tags: ["Data Management & Persistence", "Distributed Systems & Scalability"],
        explanation: 'A global index lives on different partitions from the base table, so it is updated after the ' +
            'write rather than within it, which is the lag in the scenario. The near miss names that maintenance ' +
            'problem. The other cost is real and easy to forget: each index consumes storage and write capacity, so ' +
            'indexes are not free reads.'
    },
    {
        setup: 'Enterprise customers want their staff to sign in with the accounts they already have.',
        question: 'What is the purpose of the federated identity pattern?',
        a: 'To improve authentication performance significantly',
        b: 'To store user passwords in a shared directory',
        c: 'To delegate authentication to external providers',
        d: 'To enable single sign-on across systems',
        e: 'To synchronise user accounts between systems nightly',
        f: 'To prevent users from ever logging out',
        mmr: 275,
        tags: ["System Architecture & Design Patterns", "Integration & Messaging"],
        explanation: 'Somebody else proves who the user is and your application trusts the assertion, so you never hold ' +
            'their credentials and offboarding at the customer takes effect immediately. The near miss names the ' +
            'experience that results. Options b and e describe copying identity around, which is the approach ' +
            'federation replaces and the one that leaves stale accounts behind.'
    },
    {
        setup: 'A mobile screen needs three fields from an endpoint that returns forty, across three calls.',
        question: 'What is the primary benefit of GraphQL over REST?',
        a: 'Enhanced security controls consistently',
        b: 'Responses that are easier to cache at the edge',
        c: 'Clients request exactly the data they need',
        d: 'Flexible queries preventing over-fetching',
        e: 'Replacing all relational databases',
        f: 'Executing code directly on the client',
        mmr: 270,
        tags: ["Integration & Messaging"],
        explanation: 'The client describes the shape it wants, which removes both the over-fetching and the multiple ' +
            'round trips in the scenario. The near miss names the over-fetching half. Option b is what you give up: ' +
            'fixed URLs cache well and a query posted to one endpoint does not, which is a real cost alongside the risk ' +
            'of a client asking for something expensive.'
    },
    {
        setup: 'A store partitioned by customer id must also answer queries by email address.',
        question: 'What is the main purpose of the index table pattern?',
        a: 'To reduce storage overhead significantly',
        b: 'To keep the primary key values sorted',
        c: 'To enable efficient queries on non-primary keys',
        d: 'To create alternate access paths for queries',
        e: 'To cache the results of frequent queries',
        f: 'To physically index books in a library',
        mmr: 280,
        tags: ["Data Management & Persistence", "Observability & Performance"],
        explanation: 'A second structure keyed by email points back to the records, so a query that does not know the ' +
            'partition key stops scanning every partition. The near miss names the alternate path. The cost is the ' +
            'usual one for derived data: the index must be maintained on every write, and it can lag, which is why ' +
            'option a has the storage effect backwards.'
    },
    {
        setup: 'A query joins two tables whose rows live on different machines.',
        question: 'What is the primary challenge with distributed joins?',
        a: 'High storage requirements consistently',
        b: 'Deciding which node plans the query',
        c: 'Network latency and data shuffling',
        d: 'Moving data across network boundaries',
        e: 'Keeping both tables on the same schema version',
        f: 'Translating SQL to French',
        mmr: 290,
        tags: ["Distributed Systems & Scalability", "Data Management & Persistence"],
        explanation: 'Matching rows that sit on different machines means moving one side to the other, and that shuffle ' +
            'is usually the dominant cost, far above the comparison work itself. The near miss names the movement. It ' +
            'is why distributed stores push you toward co-locating related data by partition key, or denormalising so ' +
            'the join never has to happen.'
    },
    {
        setup: 'A public endpoint must validate and sanitise every request before it reaches your core service.',
        question: 'What is the purpose of the gatekeeper pattern?',
        a: 'To balance system load efficiently',
        b: 'To cache responses close to the client',
        c: 'To protect applications by validating requests',
        d: 'To act as security front door',
        e: 'To authenticate users against a directory',
        f: 'To manually approve every network request',
        mmr: 275,
        tags: ["Resilience & Reliability", "System Architecture & Design Patterns"],
        explanation: 'A separate instance with reduced privileges handles untrusted input, so a compromise gets an ' +
            'attacker somewhere with little access rather than into the service holding the data. The near miss names ' +
            'the front-door role. Authentication is one thing it may do; the defining property is the privilege ' +
            'separation between the part exposed and the part that matters.'
    },
    {
        setup: 'Staging and production were both set up by hand and no longer match.',
        question: 'What is the main benefit of infrastructure as code?',
        a: 'Improved system performance significantly',
        b: 'Faster provisioning of new environments',
        c: 'Reproducible and version-controlled infrastructure',
        d: 'Treating infrastructure like software artifacts',
        e: 'Hiding servers inside code repositories',
        f: 'Writing data center blueprints in Python',
        mmr: 270,
        tags: ["Deployment & Operations (DevOps)"],
        explanation: 'Both environments come from one definition that is reviewed, versioned and rebuildable, so they ' +
            'cannot drift apart the way the scenario describes. The near miss names the mindset behind it. Speed, ' +
            'option b, is a genuine benefit and the smaller one: the reproducibility is what makes a rebuild trustworthy ' +
            'rather than merely fast.'
    },
    {
        setup: 'Your application checks a cache, and on a miss it reads the database and stores the result.',
        question: 'What is the primary purpose of the cache-aside pattern?',
        a: 'To improve security controls significantly',
        b: 'To write through the cache on every update',
        c: 'To load data into cache on demand',
        d: 'Application manages cache directly',
        e: 'The database caches queries automatically',
        f: 'Storing data in an off-site physical location',
        mmr: 270,
        tags: ["Observability & Performance", "System Architecture & Design Patterns"],
        explanation: 'Only data somebody asked for is cached, so the cache fills with what is actually used rather than ' +
            'everything. The application owns the logic, which is the near miss and the reason the pattern is easy to ' +
            'adopt and easy to get subtly wrong. Option b is write-through, the alternative where the cache sits in the ' +
            'write path rather than beside it.'
    },
    {
        setup: 'A view counter incremented from many nodes at once loses updates under load.',
        question: 'What is the main challenge with distributed counters?',
        a: 'High storage overhead consistently',
        b: 'Choosing how often to persist the value',
        c: 'Maintaining accuracy across concurrent updates',
        d: 'Achieving correctness without coordination overhead',
        e: 'Displaying very large numbers to users',
        f: 'Counting sheep to sleep',
        mmr: 285,
        tags: ["Distributed Systems & Scalability"],
        explanation: 'Read, add one, write is a lost-update waiting to happen once several nodes do it at once, and the ' +
            'fixes all cost something: an atomic operation on one node reintroduces a bottleneck, and sharded counters ' +
            'summed on read give up exactness at any instant. The near miss names that trade between correctness and ' +
            'coordination, which is the whole of the problem.'
    },
    {
        setup: 'An orchestrator must decide whether to route traffic to an instance and when to restart it.',
        question: 'What is the purpose of the health endpoint monitoring pattern?',
        a: 'To improve system performance significantly',
        b: 'To expose application metrics for dashboards',
        c: 'To verify application availability and responsiveness',
        d: 'To enable external health checks',
        e: 'To log every request the service handles',
        f: 'To check the temperature of the CPU manually',
        mmr: 265,
        tags: ["Observability & Performance", "Resilience & Reliability"],
        explanation: 'The application answers a question about itself that something outside can act on, which is what ' +
            'the scenario needs. The near miss names the external checking. The distinction worth keeping is liveness ' +
            'against readiness: failing liveness should mean restart me, failing readiness should mean keep traffic ' +
            'away for now, and conflating them gets busy services killed.'
    },
    {
        setup: 'An order service calls a shipping service directly, and shipping restarts during a deploy.',
        question: 'What is the primary benefit of asynchronous messaging?',
        a: 'Reduced operational costs significantly',
        b: 'Simpler debugging of end-to-end flows',
        c: 'Decoupling and resilience to failures',
        d: 'Temporal decoupling of components',
        e: 'It completely eliminates network latency',
        f: 'It ensures messages arrive instantly',
        mmr: 275,
        tags: ["Integration & Messaging", "Resilience & Reliability"],
        explanation: 'The sender finishes when the message is accepted, so the receiver can restart without the sender ' +
            'failing, which is the scenario. The near miss names that as temporal decoupling, the precise term. What ' +
            'you buy it with is what option b denies: the flow becomes harder to follow, and consumers must tolerate ' +
            'duplicates and out-of-order delivery.'
    },
    {
        setup: 'One table has outgrown the largest machine you can buy, and replication has not helped.',
        question: 'What is the main purpose of the sharding pattern?',
        a: 'To improve security controls significantly',
        b: 'To keep a full copy of the data on each node',
        c: 'To partition data horizontally for scalability',
        d: 'To distribute data across multiple nodes',
        e: 'To move older rows into cheaper storage',
        f: 'To merge all tables into one',
        mmr: 280,
        tags: ["Data Management & Persistence", "Distributed Systems & Scalability"],
        explanation: 'Each shard holds a slice of the rows, so capacity grows with shard count, which replication ' +
            'cannot do because every replica holds everything. That is why the scenario needs this rather than more ' +
            'replicas. The near miss names the distribution. The bill is the shard key: queries without it must ask ' +
            'every shard, and cross-shard joins and transactions become hard or absent.'
    },
    {
        setup: 'Twenty services call each other inside the cluster and each trusts anything already inside it.',
        question: 'What is the primary challenge with microservices security?',
        a: 'High performance overhead consistently',
        b: 'Choosing one identity provider for all services',
        c: 'Securing communication between services',
        d: 'Implementing defense in depth across services',
        e: 'Encrypting traffic entering the cluster',
        f: 'Building a moat around the data center',
        mmr: 290,
        tags: ["Microservices & Service Communication", "Resilience & Reliability"],
        explanation: 'A monolith had one perimeter and internal calls were function calls; splitting it turns those ' +
            'into network calls that all need identity and authorisation of their own. The scenario is the standard ' +
            'weakness: a hard shell with a trusting interior, so one compromised service reaches everything. The near ' +
            'miss names the layered answer, and option e is the perimeter that is not enough on its own.'
    },
    {
        setup: 'Images and scripts are served by your application servers and users abroad wait for them.',
        question: 'What is the purpose of the static content hosting pattern?',
        a: 'To improve security controls significantly',
        b: 'To compress assets before they are sent',
        c: 'To deliver static assets efficiently via CDN',
        d: 'To offload static content to edge locations',
        e: 'To generate pages ahead of each request',
        f: 'To prevent any dynamic code from ever running',
        mmr: 260,
        tags: ["Observability & Performance", "Deployment & Operations (DevOps)"],
        explanation: 'Assets that never change per user move to storage and an edge network, so they are served closer ' +
            'to the user and your application stops spending capacity on bytes it did not compute. The near miss names ' +
            'the edge placement. Compression, option b, helps and does nothing about the distance, which is the cost ' +
            'the scenario is actually paying.'
    },
    {
        setup: 'A legacy system must be replaced and the business will not fund a stop-the-world rewrite.',
        question: 'What is the main benefit of the strangler fig pattern?',
        a: 'Improved system performance significantly',
        b: 'A single cutover date everyone can plan around',
        c: 'Incremental migration with reduced risk',
        d: 'Replacing legacy systems piece by piece',
        e: 'Running both systems permanently in parallel',
        f: 'Hiding legacy code in a dark room',
        mmr: 280,
        tags: ["System Architecture & Design Patterns", "Deployment & Operations (DevOps)"],
        explanation: 'Value ships throughout rather than at the end, and each step is small enough to reverse, so the ' +
            'project cannot fail all at once. The near miss names the mechanism producing that. Option b is what a ' +
            'big-bang rewrite offers and is precisely the risk being avoided, since a single date concentrates every ' +
            'unknown into one evening.'
    },
    {
        setup: 'A burst of traffic threatens to exhaust the service and degrade it for everyone.',
        question: 'What is the primary purpose of the throttling pattern?',
        a: 'To improve system performance significantly',
        b: 'To queue excess requests until capacity frees',
        c: 'To control resource consumption',
        d: 'To prevent resource exhaustion',
        e: 'To distribute load across more instances',
        f: 'To make the internet slower on purpose',
        mmr: 270,
        tags: ["Resilience & Reliability"],
        explanation: 'Serving fewer requests well beats serving all of them badly, so the system limits consumption ' +
            'rather than collapsing under it. The near miss names the failure being prevented. Option b is a related ' +
            'and different choice: queuing defers the work and grows latency, where throttling declines it, and under ' +
            'sustained overload the queue is what turns a slowdown into an outage.'
    },
    {
        setup: 'An operation must update three services and either all of them change or none do.',
        question: 'What is the main challenge with distributed transactions?',
        a: 'High storage overhead consistently',
        b: 'Agreeing on one database vendor',
        c: 'Maintaining ACID properties across services',
        d: 'Achieving atomicity without blocking',
        e: 'Serialising the payload between services',
        f: 'Using a single database for the whole world',
        mmr: 295,
        tags: ["Distributed Systems & Scalability", "Data Management & Persistence"],
        explanation: 'A single database delivers atomicity with a lock and a log it fully controls; across services ' +
            'nobody controls everything, so you choose between blocking protocols that hold resources and compensating ' +
            'approaches that expose intermediate states. The near miss names that exact tension. There is no option ' +
            'that gives you both, which is why sagas are common.'
    },
    {
        setup: 'One model serves both a complex write path and a wide reporting read path, and suits neither.',
        question: 'What is the purpose of the command query responsibility segregation?',
        a: 'To improve security controls significantly',
        b: 'To reduce the amount of code overall',
        c: 'To separate read and write concerns',
        d: 'To use different models for updates and queries',
        e: 'To move every read onto a replica database',
        f: 'To force all users to use a CLI',
        mmr: 290,
        tags: ["System Architecture & Design Patterns", "Data Management & Persistence"],
        explanation: 'Two models, each shaped for its own job, which is the scenario\'s way out. The near miss states ' +
            'that separation precisely. Option b is the opposite of the cost: this is more code plus the ' +
            'synchronisation between the sides, which is why it is a deliberate choice rather than a default. Separate ' +
            'databases are one way to implement it and are not required.'
    },
    {
        setup: 'A screen needs orders, customers and shipping data, and each lives behind a different service.',
        question: 'What is the primary benefit of the api composition pattern?',
        a: 'Enhanced security controls consistently',
        b: 'Reading directly from each service database',
        c: 'Aggregating data from multiple services',
        d: 'Joining data without database joins',
        e: 'Keeping a copy of all three datasets locally',
        f: 'Merging all endpoints into a single giant endpoint',
        mmr: 280,
        tags: ["Microservices & Service Communication", "Integration & Messaging"],
        explanation: 'One component queries each service and combines the results in memory, which is the simple answer ' +
            'when services own their data. The near miss names the in-memory join. Its limits are worth knowing: the ' +
            'work is proportional to the largest result set, and a slow or failing service degrades the whole ' +
            'response, which is when a maintained read model starts to look better.'
    },
    {
        setup: 'A saga books a flight, then fails at the hotel step, and the flight is already confirmed.',
        question: 'What is the main purpose of the compensating transaction pattern?',
        a: 'To improve system performance significantly',
        b: 'To retry the failed step until it succeeds',
        c: 'To undo effects of failed distributed operations',
        d: 'To implement rollback for saga transactions',
        e: 'To hold each step uncommitted until the last one',
        f: 'To manually undo every action with SQL',
        mmr: 290,
        tags: ["Distributed Systems & Scalability", "Resilience & Reliability"],
        explanation: 'The flight is committed, so there is nothing to roll back and something must actively cancel it. ' +
            'That is a business action rather than a database one, and it need not restore the world exactly: a ' +
            'cancellation fee may remain. The near miss names the role it plays in a saga. Option e describes ' +
            'two-phase commit, which is what sagas avoid.'
    },
    {
        setup: 'An event generated at 14:00 arrives at 14:07, after the window it belongs to has been reported.',
        question: 'What is the primary challenge with stream processing?',
        a: 'High storage requirements consistently',
        b: 'Choosing how many partitions to use',
        c: 'Handling late-arriving and out-of-order data',
        d: 'Managing event time vs processing time',
        e: 'Keeping consumers subscribed to the topic',
        f: 'Catching fish in the data stream',
        mmr: 285,
        tags: ["Data Management & Persistence", "Integration & Messaging"],
        explanation: 'When something happened and when you saw it are different clocks, and every hard decision follows ' +
            'from that gap: how long to hold a window open, what to do with an event that arrives after it closed, ' +
            'whether to restate a published result. The near miss names the two clocks, which is the precise framing ' +
            'and the reason watermarks exist.'
    },
    {
        setup: 'Changing a timeout means rebuilding and redeploying the service.',
        question: 'What is the purpose of the external configuration store pattern?',
        a: 'To improve system performance significantly',
        b: 'To encrypt the values the application reads',
        c: 'To manage configuration separately from code',
        d: 'To centralize config across deployments',
        e: 'To pass every setting as a command-line flag',
        f: 'To delete configuration entirely',
        mmr: 270,
        tags: ["Deployment & Operations (DevOps)", "System Architecture & Design Patterns"],
        explanation: 'Settings live outside the artefact, so one build runs in every environment and a value can change ' +
            'without a release. The near miss names the centralisation that follows. The discipline it demands is that ' +
            'configuration is now a moving part with no code review, so it needs versioning and audit of its own, or ' +
            'you have traded a slow change for an untracked one.'
    },
    {
        setup: 'A helper sorts the list you passed it and the caller finds its own list reordered.',
        question: 'What is the main benefit of immutable data structures?',
        a: 'Improved system performance significantly',
        b: 'Lower memory use than mutable equivalents',
        c: 'Thread-safety and predictable behavior',
        d: 'Eliminating race conditions',
        e: 'Faster updates, since nothing is copied',
        f: 'Never allowing users to change their passwords',
        mmr: 275,
        tags: ["Data Management & Persistence", "Resilience & Reliability"],
        explanation: 'A value nobody can change is safe to share, so it can be passed anywhere and read by any thread ' +
            'without locks and without the surprise in the scenario. The near miss names one consequence, though it ' +
            'overstates slightly: immutability removes races over that data, not every race. Options b and e have the ' +
            'cost backwards, since a change means producing a new value.'
    },
    {
        setup: 'Clients must reach twelve services and should not need to know twelve addresses.',
        question: 'What is the primary purpose of the gateway routing pattern?',
        a: 'To cache request responses permanently',
        b: 'To combine several service calls into one',
        c: 'To route requests to appropriate service',
        d: 'To direct traffic based on request attributes',
        e: 'To authenticate every incoming request',
        f: 'To block all traffic permanently',
        mmr: 270,
        tags: ["Microservices & Service Communication", "System Architecture & Design Patterns"],
        explanation: 'One address in front, with the path or headers deciding where a request goes, so services can be ' +
            'split, merged or moved without clients noticing. The near miss names the mechanism. Options b and e are ' +
            'the neighbouring gateway patterns, aggregation and offloading, which the same component often also does ' +
            'and which are separately named for a reason.'
    },
    {
        setup: 'A user updates their profile and the next screen still shows the old value.',
        question: 'What is the main challenge with eventually consistent systems?',
        a: 'Performance degradation issues consistently',
        b: 'The bandwidth replication between nodes needs',
        c: 'Application complexity handling temporary inconsistency',
        d: 'Designing for stale reads and conflicts',
        e: 'Deciding how many replicas to run',
        f: 'Refreshing the page until the data is correct',
        mmr: 285,
        tags: ["Distributed Systems & Scalability", "Data Management & Persistence"],
        explanation: 'The database gets simpler and the application gets harder: somebody must decide what the ' +
            'interface shows while replicas disagree, and read-your-own-writes is the case users notice immediately. ' +
            'The near miss names the two things to design for. That work does not disappear if you ignore it; it ' +
            'reappears as bug reports about data that vanished.'
    },
    {
        setup: 'Twelve small services each sit on their own machine at four percent utilisation.',
        question: 'What is the purpose of the compute resource consolidation pattern?',
        a: 'To improve security controls significantly',
        b: 'To reduce the number of services you maintain',
        c: 'To raise utilization of shared resources',
        d: 'To reduce infrastructure costs through sharing',
        e: 'To move every workload onto one large server',
        f: 'To fire the DevOps team',
        mmr: 275,
        tags: ["Observability & Performance", "System Architecture & Design Patterns"],
        explanation: 'Workloads share hosts so the capacity you pay for is the capacity you use, which is the waste in ' +
            'the scenario. The near miss names the saving. The trade is isolation: co-located workloads can interfere, ' +
            'so this is applied to compatible ones rather than everything, which is what option e mistakes for the ' +
            'pattern.'
    },
    {
        setup: 'A mobile app and a desktop app need very different shapes of the same underlying data.',
        question: 'What is the primary benefit of the backends for frontends pattern?',
        a: 'Reduced operational costs significantly',
        b: 'One shared API contract for every client',
        c: 'Optimized APIs for specific client needs',
        d: 'Custom API per UI without backend changes',
        e: 'Giving the frontend developers root database access',
        f: 'Writing backend code in HTML',
        mmr: 280,
        tags: ["Microservices & Service Communication", "Integration & Messaging"],
        explanation: 'Each client gets a backend shaped for it, owned by the team that owns that client, so a change ' +
            'for mobile cannot break the desktop. The near miss names the independence. Option b describes the ' +
            'situation this replaces: one API serving every client ends up compromising for all of them, and every ' +
            'change needs cross-team negotiation. The cost is duplication between the backends.'
    },
    {
        setup: 'An order service must tell billing, shipping and analytics, and should not know they exist.',
        question: 'What is the main purpose of the publisher-subscriber pattern?',
        a: 'To improve system performance significantly',
        b: 'To deliver each message to exactly one consumer',
        c: 'To enable event-driven communication between services',
        d: 'To decouple publishers from consumers',
        e: 'To guarantee subscribers process in order',
        f: 'To force consumers to watch ads',
        mmr: 270,
        tags: ["Integration & Messaging", "System Architecture & Design Patterns"],
        explanation: 'The publisher announces that something happened and does not know or care who listens, so a ' +
            'fourth subscriber can be added without touching it. The near miss names that decoupling. Option b is the ' +
            'competing consumers arrangement, where a message goes to one of several workers, which is the contrast ' +
            'worth holding: one copy each here, one copy total there.'
    },
    {
        setup: 'A request failed somewhere across nine services and each has its own log stream.',
        question: 'What is the primary challenge with distributed debugging?',
        a: 'High storage requirements consistently',
        b: 'Getting log access on every machine',
        c: 'Correlating events across multiple services',
        d: 'Reconstructing request flow across boundaries',
        e: 'Reproducing the failure on a developer machine',
        f: 'Sending error logs via postal mail',
        mmr: 280,
        tags: ["Observability & Performance", "Distributed Systems & Scalability"],
        explanation: 'The information exists and is scattered, so the work is assembling one story from nine sources ' +
            'that share no thread unless you gave them one. The near miss names the reconstruction. That is why ' +
            'correlation identifiers and tracing are treated as infrastructure rather than as nice extras: without ' +
            'them the assembly is manual and often impossible.'
    },
    {
        setup: 'Reporting queries are slowing the same database that serves customer writes.',
        question: 'What is the purpose of the leader-follower replication?',
        a: 'To improve security controls significantly',
        b: 'To split the rows across several machines',
        c: 'To scale reads and provide redundancy',
        d: 'To enable read replicas and failover',
        e: 'To let any node accept writes directly',
        f: 'To make one server do all the work while others watch',
        mmr: 275,
        tags: ["Data Management & Persistence", "Distributed Systems & Scalability"],
        explanation: 'One node takes the writes and others copy from it, so reads distribute and a follower can be ' +
            'promoted if the leader dies. That addresses the scenario and does nothing for write capacity, which is ' +
            'option b, sharding. The near miss names both benefits. The consequence to design around is replication ' +
            'lag: a read right after a write may not see it.'
    },
    {
        setup: 'A vendor API uses terminology and structures that would distort your domain model.',
        question: 'What is the main benefit of the anti-corruption layer?',
        a: 'Improved system performance significantly',
        b: 'Fewer calls made to the external system',
        c: 'Isolating domain model from external systems',
        d: 'Preventing legacy system pollution',
        e: 'Validating that external data is well formed',
        f: 'Filtering out curse words from the database',
        mmr: 285,
        tags: ["System Architecture & Design Patterns", "Integration & Messaging"],
        explanation: 'Translation happens once at the boundary, so the vendor\'s concepts stop there and your model ' +
            'keeps its own vocabulary. The near miss names what is being kept out. Corruption here is conceptual ' +
            'rather than security: the risk is that a foreign model quietly becomes yours because it arrived in every ' +
            'payload and nobody translated it.'
    },
    {
        setup: 'Updates for one customer must be applied in order while different customers process in parallel.',
        question: 'What is the primary purpose of the sequential convoy pattern?',
        a: 'To improve processing performance significantly',
        b: 'To process every message strictly one at a time',
        c: 'To process related messages in order',
        d: 'To maintain ordering for correlated messages',
        e: 'To retry messages that arrive out of sequence',
        f: 'To process messages exactly at midnight',
        mmr: 290,
        tags: ["Integration & Messaging", "System Architecture & Design Patterns"],
        explanation: 'Ordering is preserved within a group and not across groups, which is exactly the scenario: one ' +
            'customer\'s updates are sequential while other customers proceed independently. The near miss names the ' +
            'correlation. Option b is the expensive alternative that gives up all parallelism to guarantee an ordering ' +
            'nobody needed globally.'
    },
    {
        setup: 'Data is replicated between continents and a write must be visible in both.',
        question: 'What is the main challenge with cross-region replication?',
        a: 'High storage costs consistently',
        b: 'Keeping the schema identical in both regions',
        c: 'Network latency and consistency trade-offs',
        d: 'Balancing latency with data consistency',
        e: 'Choosing which region owns each customer',
        f: 'Digging tunnels for fiber optic cables',
        mmr: 285,
        tags: ["Distributed Systems & Scalability", "Data Management & Persistence"],
        explanation: 'Physics sets a floor: a round trip between continents costs tens of milliseconds, so waiting for ' +
            'the far side makes every write slow and not waiting means the regions disagree for a while. The near miss ' +
            'names the balance. There is no configuration that removes it, which is why this is a design decision ' +
            'rather than a tuning exercise.'
    },
    {
        setup: 'A rate limit must be lowered during an incident and a deploy takes twenty minutes.',
        question: 'What is the purpose of the runtime reconfiguration pattern?',
        a: 'To improve security controls significantly',
        b: 'To keep configuration in the deployed artefact',
        c: 'To change behavior without redeployment',
        d: 'To update configuration dynamically at runtime',
        e: 'To restart the process whenever settings change',
        f: 'To rewrite source code while the app is running',
        mmr: 275,
        tags: ["Deployment & Operations (DevOps)", "System Architecture & Design Patterns"],
        explanation: 'The application watches for changes and applies them while running, so the twenty minutes ' +
            'disappears when it matters most. The near miss names the mechanism. The obligation is that a bad value now ' +
            'reaches production instantly with no build to catch it, so validation and a way back are part of the ' +
            'pattern rather than optional extras.'
    },
    {
        setup: 'A library moves from 2.4.1 to 3.0.0 and a consumer must decide whether upgrading is safe.',
        question: 'What is the primary benefit of semantic versioning?',
        a: 'Improved system performance significantly',
        b: 'A predictable schedule for releasing versions',
        c: 'Clear communication of breaking changes',
        d: 'Structured version numbers indicating compatibility',
        e: 'A guarantee that upgrades never break anything',
        f: 'Using random strings for every release',
        mmr: 260,
        tags: ["Integration & Messaging", "Deployment & Operations (DevOps)"],
        explanation: 'The major number moving is a promise that something incompatible changed, so consumers can ' +
            'automate patch and minor upgrades and reserve human attention for the rest. The near miss names the ' +
            'structure that carries the promise. It says nothing about release cadence, and option e is what it ' +
            'explicitly does not offer: it labels breakage rather than preventing it.'
    },
    {
        setup: 'An order service should tell others that an order was placed without sending the whole order.',
        question: 'What is the main purpose of the event notification pattern?',
        a: 'To improve system performance significantly',
        b: 'To carry full state to every interested service',
        c: 'To inform systems of state changes',
        d: 'To broadcast state changes asynchronously',
        e: 'To request data from another service directly',
        f: 'To send text messages to users for every click',
        mmr: 270,
        tags: ["Integration & Messaging", "System Architecture & Design Patterns"],
        explanation: 'A thin message says something happened and where to look, so the publisher stays decoupled and ' +
            'receivers fetch what they need. The near miss names the broadcast. Option b is the contrasting variant, ' +
            'event-carried state transfer, which removes the callback at the cost of larger messages and duplicated ' +
            'data. Both are valid and the choice is about coupling against chattiness.'
    },
    {
        setup: 'One deployment serves two hundred customers and each expects its data to be invisible to the rest.',
        question: 'What is the primary challenge with multi-tenancy?',
        a: 'High performance overhead consistently',
        b: 'Choosing a billing model per tenant',
        c: 'Data isolation and tenant customization',
        d: 'Balancing shared resources with isolation',
        e: 'Provisioning a database for each tenant',
        f: 'Allowing multiple users to share a single keyboard',
        mmr: 285,
        tags: ["System Architecture & Design Patterns", "Distributed Systems & Scalability"],
        explanation: 'Sharing is what makes the economics work and isolation is what makes it sellable, and every ' +
            'design decision sits between them. The near miss names that balance. The other half is the noisy ' +
            'neighbour: one tenant\'s heavy usage degrading everyone else, which is why quotas and per-tenant limits ' +
            'appear even when the data separation is sound.'
    },
    {
        setup: 'Growth has hit a ceiling that one deployment of the whole stack cannot pass.',
        question: 'What is the purpose of the deployment stamps pattern?',
        a: 'To improve security controls significantly',
        b: 'To deploy the same build to several environments',
        c: 'To deploy multiple independent copies',
        d: 'To create isolated deployment units per tenant',
        e: 'To roll out a release gradually by region',
        f: 'To collect postage fees for network packets',
        mmr: 280,
        tags: ["Deployment & Operations (DevOps)", "Distributed Systems & Scalability"],
        explanation: 'Rather than scaling one instance of everything, you run many complete copies and assign tenants ' +
            'to them, so growth becomes adding another stamp. The near miss names the per-tenant isolation. The ' +
            'benefits compound: a stamp is a blast radius, a deployment unit and a capacity unit at once. The cost is ' +
            'operating many identical systems and routing correctly between them.'
    },
    {
        setup: 'Four developers work on branches for two weeks and merging them takes three days.',
        question: 'What is the main benefit of continuous integration?',
        a: 'Reduced operational costs significantly',
        b: 'Automatic deployment of every commit to production',
        c: 'Early detection of integration issues',
        d: 'Frequent merging catches conflicts quickly',
        e: 'A guarantee that the main branch always works',
        f: 'You never have to test code again',
        mmr: 265,
        tags: ["Deployment & Operations (DevOps)"],
        explanation: 'Integration pain grows with the time between integrations, so merging often makes each merge ' +
            'small and each conflict fresh. The near miss names the mechanism. Option b is continuous deployment, one ' +
            'step further along, and option e overstates: continuous integration surfaces breakage quickly rather than ' +
            'preventing it, and that is the whole value.'
    },
    {
        setup: 'An endpoint starts a report that takes four minutes and the client cannot hold the connection.',
        question: 'What is the primary purpose of the async request-reply pattern?',
        a: 'To improve system performance significantly',
        b: 'To keep the connection alive until work finishes',
        c: 'To handle operations that run long',
        d: 'To enable non-blocking request processing',
        e: 'To run the work on a schedule instead',
        f: 'To completely ignore user requests',
        mmr: 280,
        tags: ["Integration & Messaging", "Resilience & Reliability"],
        explanation: 'Accept the request, return an identifier and a place to check, and let the client poll or be ' +
            'called back, so nothing holds a connection for four minutes. The near miss names the non-blocking ' +
            'property. The cost is that the client now tracks work it cannot watch finish, so status endpoints and ' +
            'terminal states become part of the contract.'
    },
    {
        setup: 'Raw JSON of several shapes was loaded without validation and analysts now query it.',
        question: 'What is the main challenge with schema-on-read?',
        a: 'High storage overhead consistently',
        b: 'Loading data slowly into the store',
        c: 'Query complexity and performance',
        d: 'Interpreting unstructured data at query time',
        e: 'Rejecting records that do not match the schema',
        f: 'Writing data to a black hole',
        mmr: 280,
        tags: ["Data Management & Persistence"],
        explanation: 'Deferring structure makes writing cheap and moves the whole burden onto every reader, who must ' +
            'now handle missing fields, changed types and several generations of shape in one query. The near miss ' +
            'names that interpretation. Options b and e describe schema-on-write, the approach being traded away: it ' +
            'is strict at load time so readers can be simple.'
    },
    {
        setup: 'Users on three continents all reach one region and the far ones feel every request.',
        question: 'What is the purpose of the geode pattern?',
        a: 'To improve security controls significantly',
        b: 'To cache static assets near each user',
        c: 'To deploy identical stacks in multiple regions',
        d: 'To provide low-latency global access',
        e: 'To replicate databases automatically',
        f: 'To keep a standby region for disaster recovery',
        mmr: 285,
        tags: ["Deployment & Operations (DevOps)", "Distributed Systems & Scalability"],
        explanation: 'Every region runs a full active deployment serving the users nearest to it, so the round trip is ' +
            'short for everyone rather than for one continent. The near miss names the outcome. Option f is the ' +
            'active-passive alternative, where the second region waits and proves nothing until it is needed. The hard ' +
            'part is the data, since writes now happen in several places.'
    },
    {
        setup: 'Disk on the primary database filled overnight and the first anyone knew was the outage.',
        question: 'What is the primary benefit of infrastructure monitoring?',
        a: 'Reduced operational costs significantly',
        b: 'A record of what happened after an incident',
        c: 'Proactive issue detection and capacity planning',
        d: 'Observing system health before failures occur',
        e: 'Alerting on-call whenever a service restarts',
        f: 'Hiring a security guard for the data center',
        mmr: 270,
        tags: ["Observability & Performance", "Deployment & Operations (DevOps)"],
        explanation: 'A disk filling is visible for days before it matters, so the value is seeing the trend rather ' +
            'than the failure. The near miss names that anticipation. Option b is a real and lesser benefit: post ' +
            'mortems need history, and history alone does not prevent the next outage. Option e is how alert fatigue ' +
            'starts, since a restart is not by itself a problem.'
    },
    {
        setup: 'A monthly summary recomputes over millions of rows every time the page is opened.',
        question: 'What is the main purpose of the materialized view pattern?',
        a: 'To improve security controls significantly',
        b: 'To keep the query definition in one place',
        c: 'To pre-aggregate data for fast queries',
        d: 'To store denormalized query results',
        e: 'To rewrite the query into a cheaper plan',
        f: 'To print database schemas on paper',
        mmr: 280,
        tags: ["Data Management & Persistence", "Observability & Performance"],
        explanation: 'The aggregate is computed on a schedule and stored, so the page reads a row instead of scanning ' +
            'millions. The near miss names the shape of what is stored. Option b describes an ordinary view, which ' +
            'centralises the definition and still runs the work on every read: the physical storage is exactly what ' +
            'separates the two, and staleness is what it costs.'
    },
    {
        setup: 'A query asks for a hundred orders and each order resolves its customer separately.',
        question: 'What is the primary challenge with GraphQL?',
        a: 'Complex security issues consistently',
        b: 'Serving responses over HTTP',
        c: 'Query complexity and N+1 problems',
        d: 'Resolving nested queries efficiently',
        e: 'Describing the schema for clients',
        f: 'Writing mathematical proofs',
        mmr: 275,
        tags: ["Integration & Messaging", "Observability & Performance"],
        explanation: 'Resolvers run per field per object, so a nested query quietly becomes a hundred and one database ' +
            'calls, which is the scenario. The near miss names the resolution problem. Batching loaders are the ' +
            'standard answer, alongside limits on query depth and cost, because a client can otherwise request ' +
            'something arbitrarily expensive in a single request.'
    },
    {
        setup: 'A partner must download one report file from your storage and nothing else.',
        question: 'What is the purpose of the valet key pattern?',
        a: 'To authenticate system users securely',
        b: 'To proxy the download through your service',
        c: 'To provide time-limited direct access',
        d: 'To generate temporary access tokens for resources',
        e: 'To share a long-lived storage account key',
        f: 'To give full admin access to everyone',
        mmr: 280,
        tags: ["System Architecture & Design Patterns", "Integration & Messaging"],
        explanation: 'A narrow credential scoped to one object and one operation, with a short life, so the partner ' +
            'talks to storage directly and your service never streams the bytes. The near miss names the token. Option ' +
            'e is the failure this replaces: a shared long-lived key cannot be scoped, cannot expire usefully, and ' +
            'cannot be recalled once it leaks.'
    },
    {
        setup: 'Every node in a cluster writes to one shared disk, and that disk is now the bottleneck.',
        question: 'What is the main benefit of the shared-nothing architecture?',
        a: 'Reduced operational costs significantly',
        b: 'Stronger consistency between the nodes',
        c: 'Independent scaling without shared resources',
        d: 'Each node operates autonomously',
        e: 'Simpler queries spanning the whole dataset',
        f: 'To store data physically closer to the user',
        mmr: 285,
        tags: ["System Architecture & Design Patterns", "Distributed Systems & Scalability"],
        explanation: 'Nothing shared means nothing contended, so capacity grows with node count instead of stopping at ' +
            'whatever the shared resource can take. The near miss names the autonomy. What you give up is options b and ' +
            'e: consistency and cross-node queries both become work you do rather than properties you inherit, which is ' +
            'the standing trade in distributed data.'
    },
    {
        setup: 'An order flow is driven by services reacting to each other\'s events with no coordinator.',
        question: 'What is the primary purpose of the choreography pattern?',
        a: 'To improve system performance significantly',
        b: 'To have one service direct the whole flow',
        c: 'To coordinate services through events',
        d: 'To enable decentralized service coordination',
        e: 'To retry each step until it succeeds',
        f: 'To remove databases completely',
        mmr: 285,
        tags: ["Microservices & Service Communication", "Integration & Messaging"],
        explanation: 'Each service knows its own trigger and its own next event, so services couple loosely and no one ' +
            'component sits in everybody\'s path. The near miss names the decentralisation. Option b is orchestration, ' +
            'the direct alternative: easier to read and change, at the cost of a central dependency. The bill here is ' +
            'that no single file describes the flow.'
    },
    {
        setup: 'Metrics arrive every second from ten thousand devices and queries mostly ask about recent hours.',
        question: 'What is the main challenge with time-series databases?',
        a: 'Complex security risks consistently',
        b: 'Indexing on columns other than time',
        c: 'Data retention and aggregation strategies',
        d: 'Managing high-volume time-stamped data efficiently',
        e: 'Writing points fast enough to keep up',
        f: 'Traveling back in time',
        mmr: 280,
        tags: ["Data Management & Persistence"],
        explanation: 'Ingest is what these engines are built for, so the pressure moves to what happens next: raw ' +
            'points cannot be kept at full resolution forever, so you decide what to downsample, to what granularity, ' +
            'and when to drop. The near miss names the volume problem generally. Those retention choices are ' +
            'irreversible, which is what makes them the difficult part.'
    },
    {
        setup: 'A background export job saturates the database and interactive requests slow down.',
        question: 'What is the purpose of the throttling pattern?',
        a: 'To improve security controls significantly',
        b: 'To run the job on a dedicated replica',
        c: 'To prevent exhaustion of shared resources',
        d: 'To limit consumption rates',
        e: 'To retry the job when resources free up',
        f: 'To make the internet slower on purpose',
        mmr: 270,
        tags: ["Resilience & Reliability"],
        explanation: 'Capping how fast the job consumes leaves headroom for the traffic that users are waiting on, so ' +
            'the system degrades deliberately instead of arbitrarily. The near miss names the mechanism. It pairs with ' +
            'prioritisation: throttling decides how much, and priority decides who gets cut first, and background work ' +
            'is usually the honest answer to that.'
    },
    {
        setup: 'A booking spans flight, hotel and car services and no shared transaction covers them.',
        question: 'What is the primary benefit of the saga pattern?',
        a: 'Improved system performance significantly',
        b: 'Locking all three services until the booking completes',
        c: 'Managing distributed transactions without locks',
        d: 'Coordinating long-running business processes',
        e: 'Guaranteeing nobody sees a partial booking',
        f: 'Deleting the entire database',
        mmr: 295,
        tags: ["Distributed Systems & Scalability", "Microservices & Service Communication"],
        explanation: 'Each step commits and releases, so nothing is held across services and a later failure is undone ' +
            'by compensating actions. That is what makes it workable over minutes or days, which is the near miss. ' +
            'Option b is two-phase commit, and option e is precisely what a saga gives up: intermediate states are ' +
            'visible, and the business has to accept that.'
    },
    {
        setup: 'An old client cannot be modified and must gain retries, timeouts and modern TLS.',
        question: 'What is the main purpose of the ambassador pattern?',
        a: 'To balance system load efficiently',
        b: 'To keep a local copy of remote responses',
        c: 'To offload common client tasks',
        d: 'To proxy connections with additional features',
        e: 'To expose one entry point for external clients',
        f: 'To automatically translate languages in transit',
        mmr: 280,
        tags: ["Microservices & Service Communication", "System Architecture & Design Patterns"],
        explanation: 'A helper process alongside the client owns the network concerns, so an unmodifiable application ' +
            'gains modern behaviour without a line changing. The near miss names the proxying. Option e is the gateway, ' +
            'the mirror image: a gateway sits in front of servers for inbound traffic, an ambassador beside a client ' +
            'for outbound.'
    },
    {
        setup: 'Two servers log the same event with timestamps eighty milliseconds apart and disagree on order.',
        question: 'What is the primary challenge with distributed time?',
        a: 'High storage overhead consistently',
        b: 'Storing timestamps in a single time zone',
        c: 'Clock synchronization and ordering events',
        d: 'Achieving consensus on event ordering',
        e: 'Formatting timestamps consistently across services',
        f: 'Stopping time completely',
        mmr: 290,
        tags: ["Distributed Systems & Scalability"],
        explanation: 'Physical clocks drift and no synchronisation removes the uncertainty entirely, so wall-clock ' +
            'timestamps cannot settle which of two nearby events happened first. The near miss names the ordering ' +
            'problem. This is why logical clocks and version vectors exist: they track causality, which is what you ' +
            'actually need, instead of chasing agreement on the time.'
    },
    {
        setup: 'Every service terminates its own TLS and checks its own tokens, each slightly differently.',
        question: 'What is the purpose of the gateway offloading pattern?',
        a: 'To improve security controls significantly',
        b: 'To route each request to the right service',
        c: 'To move shared functionality to gateway',
        d: 'To centralize cross-cutting concerns',
        e: 'To combine several service calls into one response',
        f: 'To block all incoming traffic',
        mmr: 275,
        tags: ["Microservices & Service Communication", "System Architecture & Design Patterns"],
        explanation: 'Work every service needs and none should own moves to the edge, so it is implemented once and ' +
            'consistently and specialised hardware can help with things like TLS. The near miss names the concerns ' +
            'being centralised. Options b and e are the sibling gateway patterns, routing and aggregation, which the ' +
            'same component often performs and which are named separately for clarity.'
    },
    {
        setup: 'A release went wrong last month and rolling back meant a redeploy that took forty minutes.',
        question: 'What is the main benefit of blue-green deployment?',
        a: 'Reduced operational costs significantly',
        b: 'Exposing the release to a small share of users',
        c: 'Rollback by switching traffic back instantly',
        d: 'Instant traffic switching between environments',
        e: 'Running the new version on the same servers',
        f: 'Deploying code to the ocean floor',
        mmr: 270,
        tags: ["Deployment & Operations (DevOps)"],
        explanation: 'The previous version is still running and untouched, so reverting is a traffic switch measured in ' +
            'seconds rather than a rebuild. The near miss names that switch. Option b is canary releasing, which limits ' +
            'exposure instead of optimising reversal. The cost here is real: two full environments, and any database ' +
            'change must work with both.'
    },
    {
        setup: 'Traffic triples for ten minutes each morning and the service falls over rather than slowing.',
        question: 'What is the primary purpose of the queue-based load leveling pattern?',
        a: 'To improve security controls significantly',
        b: 'To add instances while the spike lasts',
        c: 'To buffer requests and smooth load',
        d: 'To absorb traffic spikes',
        e: 'To reject requests once capacity is reached',
        f: 'To delete messages permanently',
        mmr: 280,
        tags: ["Integration & Messaging", "Resilience & Reliability"],
        explanation: 'A queue between arrival and processing lets the consumer work at its own steady rate while the ' +
            'queue absorbs the peak, so the system is sized for the average rather than the maximum. The near miss ' +
            'names the absorption. This only works for work that can wait: options b and e are the alternatives when ' +
            'it cannot, and a queue that never drains is just a slower failure.'
    },
    {
        setup: 'Forty services write logs locally and diagnosing anything means opening forty machines.',
        question: 'What is the main challenge with log aggregation?',
        a: 'High storage costs consistently',
        b: 'Choosing a log format each service emits',
        c: 'Volume, velocity, and correlation',
        d: 'Processing massive log streams in real-time',
        e: 'Deciding which log level to use',
        f: 'Deleting logs as fast as they arrive',
        mmr: 275,
        tags: ["Observability & Performance"],
        explanation: 'Collecting is the easy part; the difficulty is that the volume is enormous, it arrives ' +
            'continuously, and none of it is connected unless something ties related lines together. The near miss ' +
            'names the throughput half. Correlation is the half people underinvest in, which is why a request ' +
            'identifier threaded through every service matters more than any storage decision.'
    },
    {
        setup: 'A workflow step calls a remote service that sometimes never responds at all.',
        question: 'What is the purpose of the scheduler agent supervisor pattern?',
        a: 'To improve system performance significantly',
        b: 'To run workflow steps on a fixed timetable',
        c: 'To manage resilient distributed workflows',
        d: 'To orchestrate fault-tolerant work steps',
        e: 'To retry every failed call automatically',
        f: 'To replace the operating system scheduler',
        mmr: 295,
        tags: ["System Architecture & Design Patterns", "Resilience & Reliability"],
        explanation: 'The supervisor is what makes this different from a plain workflow engine: something separate ' +
            'watches for steps that failed or simply stopped responding and decides between retrying and compensating. ' +
            'A step that hangs forever is invisible to the step itself, which is why option e is not enough. The near ' +
            'miss names the fault tolerance being designed in.'
    },
    {
        setup: 'A data pipeline suits one language and the web tier suits another, and the team uses one everywhere.',
        question: 'What is the primary benefit of polyglot programming?',
        a: 'Reduced operational costs significantly',
        b: 'A single skill set across the whole team',
        c: 'Using best language for each problem',
        d: 'Leveraging language-specific strengths',
        e: 'Letting each developer choose their favourite',
        f: 'Using a different language for every line of code',
        mmr: 275,
        tags: ["System Architecture & Design Patterns"],
        explanation: 'Different problems have different natural tools, and forcing one language everywhere means some ' +
            'part of the system is written against the grain. The near miss names the strengths being used. Option e is ' +
            'the failure mode rather than the benefit: every additional language is another build, another set of ' +
            'libraries and another hiring constraint, so the choice has to be per problem, not per person.'
    },
    {
        setup: 'A slow report endpoint consumes the shared thread pool and login requests start timing out.',
        question: 'What is the main purpose of the bulkhead pattern?',
        a: 'To improve system performance significantly',
        b: 'To stop calling a dependency that is failing',
        c: 'To isolate failures to prevent cascades',
        d: 'To partition resources for fault isolation',
        e: 'To restart the service when it becomes unhealthy',
        f: 'Storing backups on redundant tape drives',
        mmr: 285,
        tags: ["Resilience & Reliability"],
        explanation: 'Separate pools mean the report endpoint can exhaust its own allocation and logins keep working, ' +
            'which is exactly the containment the scenario needs. The near miss names the partitioning. Option b is the ' +
            'circuit breaker, the natural companion: bulkheads limit how far a failure spreads, breakers stop you ' +
            'calling the thing that is failing.'
    },
    {
        setup: 'A function must finish inside a hard limit and its first invocation after idle is slow.',
        question: 'What is the primary challenge with serverless functions?',
        a: 'Complex security issues consistently',
        b: 'Paying for capacity while nothing runs',
        c: 'Cold starts and execution limits',
        d: 'Initialization latency and timeout constraints',
        e: 'Deploying the function to a server',
        f: 'They require you to physically insert a coin',
        mmr: 280,
        tags: ["Deployment & Operations (DevOps)", "Observability & Performance"],
        explanation: 'Both constraints come from the same design: the platform starts you on demand, which costs the ' +
            'cold start, and bounds how long you may run, which rules out long jobs. The near miss names them ' +
            'precisely. Option b is the problem serverless removes, since idle capacity is exactly what you stop paying ' +
            'for, which is the trade being made.'
    },
    {
        setup: 'A system keeps every change as an appended fact and derives current state from them.',
        question: 'What is the purpose of the event store pattern?',
        a: 'To improve system performance significantly',
        b: 'To keep a queue of events awaiting consumers',
        c: 'To persist events as source of truth',
        d: 'To append immutable event history',
        e: 'To log events for later troubleshooting',
        f: 'To store events on paper',
        mmr: 290,
        tags: ["Data Management & Persistence", "System Architecture & Design Patterns"],
        explanation: 'The events are the authoritative record rather than a copy of one, which is what separates this ' +
            'from logging or from a queue. The near miss names the append-only history. Options b and e are the two ' +
            'things it is most often confused with: a queue delivers and forgets, a log describes, and an event store ' +
            'is the database.'
    },
    {
        setup: 'A new environment must be created and the only record of the last one is somebody\'s memory.',
        question: 'What is the main benefit of infrastructure as code?',
        a: 'Improved system performance significantly',
        b: 'Cheaper hosting than manual provisioning',
        c: 'Reproducibility and version control',
        d: 'Automating infrastructure provisioning',
        e: 'Documenting the environment for other people',
        f: 'Writing data center blueprints in Python',
        mmr: 270,
        tags: ["Deployment & Operations (DevOps)"],
        explanation: 'The definition is executable, so it cannot quietly stop matching reality the way documentation ' +
            'does, and it can be reviewed and rolled back like any other change. The near miss names the automation. ' +
            'Option e is the closest wrong answer: a document describes intent, and this reproduces the environment, ' +
            'which is a different guarantee entirely.'
    },
    {
        setup: 'A dependency fails briefly and every client retries at once, keeping it down.',
        question: 'What is the primary purpose of the retry with exponential backoff?',
        a: 'To improve security controls significantly',
        b: 'To retry immediately until the call succeeds',
        c: 'To handle transient failures gracefully',
        d: 'To avoid overwhelming failing services',
        e: 'To fail the request on the first error',
        f: 'To infinitely retry without limits',
        mmr: 270,
        tags: ["Resilience & Reliability"],
        explanation: 'Retrying rides out a blip and backing off keeps the retries from becoming the outage, which is ' +
            'precisely the pile-on described. The near miss names the restraint half. Add jitter, or synchronised ' +
            'clients back off together and arrive together anyway, and cap the attempts, since option f is the version ' +
            'of this that turns a brief failure into a sustained one.'
    },
    {
        setup: 'Your service runs in three regions and a write in one must be visible in the others.',
        question: 'What is the main challenge with multi-region deployments?',
        a: 'High storage overhead consistently',
        b: 'Deploying the same build to every region',
        c: 'Data consistency and latency',
        d: 'Balancing replication lag with availability',
        e: 'Configuring DNS to route users regionally',
        f: 'Translating UI to different languages',
        mmr: 285,
        tags: ["Deployment & Operations (DevOps)", "Distributed Systems & Scalability"],
        explanation: 'Running the code in three places is largely solved; agreeing on the data is not, because the ' +
            'speed of light sets a floor on the round trip and waiting for it makes every write slow. The near miss ' +
            'names the trade. Options b and e are real tasks with known answers, which is what makes them tempting and ' +
            'not the challenge.'
    },
    {
        setup: 'One large routine validates, enriches, scores and stores a record in a single method.',
        question: 'What is the purpose of the pipes and filters architecture?',
        a: 'To improve security controls significantly',
        b: 'To run each stage on a separate machine',
        c: 'To decompose complex processing into stages',
        d: 'To chain transformations sequentially',
        e: 'To process records in parallel batches',
        f: 'To pipe data into a black hole',
        mmr: 275,
        tags: ["System Architecture & Design Patterns", "Integration & Messaging"],
        explanation: 'Splitting the routine into independent stages makes each one testable alone, reusable elsewhere ' +
            'and reorderable, and the pipeline becomes the assembly rather than the code. The near miss names the ' +
            'chaining. Distribution and parallelism, options b and e, are things the shape then permits rather than ' +
            'the reason to adopt it.'
    },
    {
        setup: 'Services written in three languages each need the same tracing and mutual TLS behaviour.',
        question: 'What is the primary benefit of the sidecar pattern?',
        a: 'Reduced operational costs significantly',
        b: 'Fewer processes running on each host',
        c: 'Common concerns without any code changes',
        d: 'Deploying helper functionality alongside apps',
        e: 'One shared library imported by every service',
        f: 'To run background virus scans',
        mmr: 280,
        tags: ["Microservices & Service Communication", "System Architecture & Design Patterns"],
        explanation: 'One sidecar implementation serves services in any language, because it works at the process ' +
            'boundary rather than inside the code. The near miss names the deployment shape. Option e is the ' +
            'alternative that fails the scenario: a shared library must be written three times and every service must ' +
            'upgrade for a change to take effect. The cost is a second process per instance.'
    },
    {
        setup: 'Actions must be queued for later execution, retried after a crash and undone on request.',
        question: 'What is the main purpose of the command pattern in distributed systems?',
        a: 'To improve system performance significantly',
        b: 'To separate reads from writes across models',
        c: 'To encapsulate requests as objects',
        d: 'To enable request queuing and undo operations',
        e: 'To validate requests before they are executed',
        f: 'To force all users to use a CLI',
        mmr: 275,
        tags: ["System Architecture & Design Patterns", "Integration & Messaging"],
        explanation: 'Once an action is data rather than a call, it can be sent over a network, stored, replayed and ' +
            'reversed, which is what makes all three requirements fall out of one idea. The near miss names the ' +
            'capabilities. Option b is CQRS, which is a related separation at architecture scale and takes its name ' +
            'from the same command vocabulary.'
    },
    {
        setup: 'A nightly job must process yesterday\'s ten million records before the morning reports run.',
        question: 'What is the primary challenge with batch processing?',
        a: 'High storage overhead consistently',
        b: 'Choosing a serialisation format for records',
        c: 'Latency and resource scheduling',
        d: 'Managing large-scale job orchestration',
        e: 'Reading records faster than they were written',
        f: 'Waiting for jobs to run over a dial-up connection',
        mmr: 275,
        tags: ["Data Management & Persistence", "Distributed Systems & Scalability"],
        explanation: 'Results are as old as the window by definition, and the work has to fit a window while competing ' +
            'for the same machines as everything else, including reruns after a failure. The near miss names the ' +
            'orchestration. Those two pressures are what push teams toward streaming, where the latency is bounded by ' +
            'arrival rather than by a schedule.'
    },
    {
        setup: 'After every deploy the first few hundred users hit an empty cache and slow responses.',
        question: 'What is the purpose of the cache warming pattern?',
        a: 'To improve security controls significantly',
        b: 'To keep entries in cache for longer',
        c: 'To pre-load cache before traffic',
        d: 'To populate cache proactively',
        e: 'To load entries on the first request for them',
        f: 'To use the CPU to generate heat',
        mmr: 270,
        tags: ["Observability & Performance", "System Architecture & Design Patterns"],
        explanation: 'The cache is filled before users arrive, so nobody pays the miss, which addresses the scenario ' +
            'directly. The near miss names the proactivity. Option e is cache-aside, the on-demand alternative this is ' +
            'defined against. The judgement is which keys to warm, since warming everything wastes work on entries ' +
            'nobody will ask for.'
    },
    {
        setup: 'Power is lost mid-transaction and the data files on disk are only partly updated.',
        question: 'What is the main benefit of the write-ahead log?',
        a: 'Improved system performance significantly',
        b: 'Smaller data files on disk',
        c: 'Durability and crash recovery',
        d: 'Ensuring transaction durability through logging',
        e: 'A record of who changed each row',
        f: 'Deleting logs automatically to save space',
        mmr: 285,
        tags: ["Data Management & Persistence", "Resilience & Reliability"],
        explanation: 'The intention reaches durable storage before the change does, so recovery can replay what was ' +
            'committed and roll back what was not. That ordering is how the durability guarantee is actually kept. The ' +
            'near miss names it. Option e is an audit log, which answers a different question; replication commonly ' +
            'ships this same log, which is a use rather than the purpose.'
    },
    {
        setup: 'A single worker cannot keep up with the queue and messages are backing up.',
        question: 'What is the primary purpose of the competing consumers pattern?',
        a: 'To improve security controls significantly',
        b: 'To deliver each message to every consumer',
        c: 'To enable parallel message processing',
        d: 'To scale message consumption horizontally',
        e: 'To preserve the order messages were sent in',
        f: 'To reduce the number of messages sent',
        mmr: 275,
        tags: ["Integration & Messaging", "Distributed Systems & Scalability"],
        explanation: 'Several consumers read the same queue and each message goes to exactly one of them, so ' +
            'throughput grows by adding workers and the backlog drains. The near miss names the scaling. Option b is ' +
            'publish and subscribe, where everyone gets a copy, and option e is what this gives up, since parallel ' +
            'consumers cannot maintain a global order.'
    },
    {
        setup: 'A column must be renamed on a table the running application reads and writes constantly.',
        question: 'What is the main challenge with schema migrations?',
        a: 'High storage overhead consistently',
        b: 'Choosing a migration tool for the team',
        c: 'Zero-downtime and rollback safety',
        d: 'Evolving schemas without service interruption',
        e: 'Running the migration quickly enough',
        f: 'Switching from relational to NoSQL weekly',
        mmr: 280,
        tags: ["Data Management & Persistence", "Deployment & Operations (DevOps)"],
        explanation: 'Old and new code run at the same time during a rollout, so the schema has to satisfy both, which ' +
            'is why the rename becomes add, backfill, switch reads, then drop. The near miss names the constraint. ' +
            'Rollback is the half people skip: a migration you cannot reverse turns a bad deploy into a much longer ' +
            'incident.'
    },
    {
        setup: 'A workflow must pass a large document between steps and the broker rejects the message size.',
        question: 'What is the purpose of the claim check pattern?',
        a: 'To validate security claims thoroughly',
        b: 'To split the payload into ordered fragments',
        c: 'To handle large message payloads',
        d: 'To store payload externally with reference',
        e: 'To compress the payload before sending it',
        f: 'To delete messages immediately',
        mmr: 285,
        tags: ["Integration & Messaging", "System Architecture & Design Patterns"],
        explanation: 'The payload goes to storage and the message carries only a reference, so the broker moves ' +
            'something small and the consumer fetches the rest. The near miss names that mechanism. Options b and e ' +
            'are the plausible alternatives and both still push the whole document through the broker, which is the ' +
            'constraint. The reference needs a lifetime, or storage fills with orphans.'
    },
    {
        setup: 'Two services share one schema and a migration for one requires the other to be redeployed.',
        question: 'What is the primary benefit of the database per service?',
        a: 'Improved system performance significantly',
        b: 'One place to run backups and migrations',
        c: 'Service autonomy and loose coupling',
        d: 'Each service owns its data schema',
        e: 'Simpler reporting across all the data',
        f: 'There is only one database password to remember',
        mmr: 280,
        tags: ["Microservices & Service Communication", "Data Management & Persistence"],
        explanation: 'A shared schema is a shared contract, so it couples deployments exactly as tightly as shared code ' +
            'would, which is the scenario. Owning the store is what restores independent release. The near miss names ' +
            'that ownership. Options b and e are the genuine costs stated as benefits: operations multiply and ' +
            'cross-service reporting becomes work you have to build.'
    },
    {
        setup: 'Three replicas each run a cleanup task and the same records are processed three times.',
        question: 'What is the main purpose of the leader election?',
        a: 'To improve system performance significantly',
        b: 'To share the work evenly between replicas',
        c: 'To coordinate activities across the replicas',
        d: 'To designate single active coordinator',
        e: 'To route requests to the healthiest replica',
        f: 'To randomly assign tasks to users',
        mmr: 290,
        tags: ["Distributed Systems & Scalability", "System Architecture & Design Patterns"],
        explanation: 'The replicas agree that one of them acts, so work that must happen once happens once and a new ' +
            'leader is chosen if that one dies. The near miss names the designation. Option b is the opposite ' +
            'intention, sharing, and the subtle risk is that a deposed leader may not know it yet, so the task itself ' +
            'should tolerate a brief overlap.'
    },
    {
        setup: 'A response shape must change and mobile clients on old versions cannot be upgraded.',
        question: 'What is the primary challenge with API versioning?',
        a: 'High storage overhead consistently',
        b: 'Choosing between URL and header versioning',
        c: 'Maintaining multiple versions and migration',
        d: 'Supporting backwards compatibility across versions',
        e: 'Documenting each version for consumers',
        f: 'Forcing users to upgrade every day',
        mmr: 275,
        tags: ["Integration & Messaging", "Deployment & Operations (DevOps)"],
        explanation: 'Adding a version is easy and living with it is not: every version is code, tests and behaviour ' +
            'you maintain, and getting consumers off an old one is a negotiation rather than a deployment. The near ' +
            'miss names the compatibility burden. Option b is the decision teams argue about most and matters least ' +
            'once either is chosen consistently.'
    },
    {
        setup: 'Password resets and bulk exports share a queue, and resets wait behind hour-long exports.',
        question: 'What is the purpose of the priority queue pattern?',
        a: 'To improve security controls significantly',
        b: 'To hold messages until a worker is free',
        c: 'To process critical messages first',
        d: 'To order messages by importance',
        e: 'To load balance messages',
        f: 'To compress message data',
        mmr: 270,
        tags: ["Integration & Messaging", "System Architecture & Design Patterns"],
        explanation: 'Urgent work overtakes bulk work instead of queuing behind it, which is what the scenario needs. ' +
            'The near miss names the ordering. The failure to design against is starvation: if high-priority messages ' +
            'keep arriving the low-priority ones never run, so implementations reserve capacity for the lower lanes or ' +
            'raise a message\'s priority as it waits.'
    },
    {
        setup: 'Testing the pricing rules currently requires a running database and message broker.',
        question: 'What is the main benefit of the hexagonal architecture?',
        a: 'Improved system performance significantly',
        b: 'Fewer classes in the finished system',
        c: 'Testability and framework independence',
        d: 'Isolating business logic from infrastructure',
        e: 'It forces the use of six different components',
        f: 'It ensures maximum database throughput',
        mmr: 280,
        tags: ["System Architecture & Design Patterns"],
        explanation: 'The core defines the ports it needs and adapters implement them, so the rules can be exercised ' +
            'against in-memory doubles and the database becomes a detail outside them. The near miss names the ' +
            'isolation producing that. The cost is what option b denies: more interfaces and more indirection, which is ' +
            'why it earns its keep on rules worth protecting rather than everywhere.'
    },
    {
        setup: 'A mobile home screen makes six calls over a slow link to assemble one view.',
        question: 'What is the primary purpose of the gateway aggregation?',
        a: 'To improve security controls significantly',
        b: 'To route each call to the right service',
        c: 'To combine multiple service calls',
        d: 'To reduce client-server round trips',
        e: 'To store data physically closer to the user',
        f: 'To encrypt data at rest',
        mmr: 280,
        tags: ["Microservices & Service Communication", "Observability & Performance"],
        explanation: 'The gateway makes the six calls over the fast internal network and returns one response, so the ' +
            'slow link is crossed once. The near miss names the saving. Option b is gateway routing, the sibling ' +
            'pattern the same component usually also performs. The cost is a component that knows about six services ' +
            'and must be changed when their contracts do.'
    },
    {
        setup: 'Rebuilding state by replaying events also re-sends the confirmation emails those events triggered.',
        question: 'What is the main challenge with event replay?',
        a: 'High storage costs consistently',
        b: 'Reading the events back quickly enough',
        c: 'Non-idempotent operations and side effects',
        d: 'Handling external system interactions during replay',
        e: 'Deciding which events to keep',
        f: 'Deleting events after viewing them',
        mmr: 290,
        tags: ["Data Management & Persistence", "Resilience & Reliability"],
        explanation: 'Replaying is safe for anything that only changes internal state and dangerous for anything that ' +
            'touched the outside world, which is the scenario exactly. The near miss names the external interactions. ' +
            'That is why replay-capable systems separate deciding from acting, so a rebuild recomputes state without ' +
            'reissuing the emails, payments and calls that happened the first time.'
    },
    {
        setup: 'A corporate customer wants staff to sign in with the identity provider they already run.',
        question: 'What is the purpose of the federated authentication?',
        a: 'To improve system performance significantly',
        b: 'To copy user accounts into your database nightly',
        c: 'To delegate authentication to trusted providers',
        d: 'To enable single sign-on across systems',
        e: 'To store passwords in a shared directory',
        f: 'To prevent users from ever logging out',
        mmr: 275,
        tags: ["System Architecture & Design Patterns", "Integration & Messaging"],
        explanation: 'Someone else proves identity and you trust the assertion, so you never hold their credentials and ' +
            'a leaver disabled at the customer loses access immediately. The near miss names the experience. Options b ' +
            'and e describe copying identity around, which is what federation replaces and what leaves stale accounts ' +
            'behind after someone leaves.'
    },
    {
        setup: 'A risky change should reach a small share of real traffic before everyone receives it.',
        question: 'What is the primary benefit of canary deployments?',
        a: 'Reduced operational costs significantly',
        b: 'Instant rollback by switching all traffic back',
        c: 'Gradual rollout with early issue detection',
        d: 'Testing production with limited user exposure',
        e: 'Running the new version only in staging first',
        f: 'Testing only on internet explorer',
        mmr: 275,
        tags: ["Deployment & Operations (DevOps)"],
        explanation: 'A slice of real traffic exercises the change under conditions staging cannot reproduce, and a ' +
            'problem affects that slice rather than everyone. The near miss names the limited exposure. Option b is ' +
            'blue-green, which optimises for reversal speed and moves everyone at once: canary trades that instant ' +
            'switch for a smaller blast radius, and it needs metrics good enough to judge the slice.'
    },
    {
        setup: 'The same build must run in three environments whose endpoints and limits differ.',
        question: 'What is the main purpose of the external configuration store?',
        a: 'To improve system performance significantly',
        b: 'To bake each environment into its own build',
        c: 'To centralize configuration outside the build',
        d: 'To separate config from application code',
        e: 'To encrypt the values the application reads',
        f: 'To delete configuration entirely',
        mmr: 270,
        tags: ["Deployment & Operations (DevOps)", "System Architecture & Design Patterns"],
        explanation: 'One artefact plus environment-specific settings means the binary you tested is the binary you ' +
            'ship, which option b gives up by building three different things. The near miss names the separation. ' +
            'Centralising also makes a value auditable and changeable without a release, and that same property is why ' +
            'configuration needs versioning of its own.'
    },
    {
        setup: 'Instances are replaced continuously by an autoscaler and their addresses change every few minutes.',
        question: 'What is the primary challenge with service discovery?',
        a: 'High storage overhead consistently',
        b: 'Choosing between client-side and server-side lookup',
        c: 'Handling dynamic topology changes',
        d: 'Tracking ephemeral service instances',
        e: 'Storing the registry durably',
        f: 'Listening to the network with a stethoscope',
        mmr: 280,
        tags: ["Microservices & Service Communication", "Distributed Systems & Scalability"],
        explanation: 'The registry is always slightly out of date because instances appear and vanish faster than any ' +
            'view of them propagates, so callers must expect to reach an address that has gone. The near miss names ' +
            'the ephemerality. That is why discovery is paired with health checking and retries rather than trusted as ' +
            'a source of truth.'
    },
    {
        setup: 'A public endpoint receives untrusted input and sits in the same process as your core logic.',
        question: 'What is the purpose of the gatekeeper pattern?',
        a: 'To balance system load efficiently',
        b: 'To cache responses for repeat requests',
        c: 'To validate and sanitize requests',
        d: 'To act as security checkpoint',
        e: 'To authenticate users before they reach the service',
        f: 'To manually approve every network request',
        mmr: 275,
        tags: ["Resilience & Reliability", "System Architecture & Design Patterns"],
        explanation: 'A separate, less privileged instance handles the untrusted input, so a compromise lands somewhere ' +
            'with little access rather than beside the data. The near miss names the checkpoint role. Authentication, ' +
            'option e, is one thing it may do; the defining property is the privilege separation between what is ' +
            'exposed and what matters.'
    },
    {
        setup: 'A partner API changes its field names twice a year and your domain code follows each time.',
        question: 'What is the main benefit of the anti-corruption layer?',
        a: 'Improved system performance significantly',
        b: 'Fewer requests made to the partner API',
        c: 'Protecting domain model from external changes',
        d: 'Translating between different domain models',
        e: 'Validating that partner responses are well formed',
        f: 'Filtering out curse words from the database',
        mmr: 285,
        tags: ["System Architecture & Design Patterns", "Integration & Messaging"],
        explanation: 'One translation point absorbs the churn, so their rename becomes a change in one file instead of ' +
            'a change everywhere your domain mentions the field. The near miss names the translation doing it. Option ' +
            'e is a genuine and narrower job: validation checks the payload is well formed, and this keeps their ' +
            'concepts from becoming yours.'
    },
    {
        setup: 'A browser must upload directly to object storage without ever holding a permanent credential.',
        question: 'What is the primary purpose of the valet key?',
        a: 'To authenticate system users securely',
        b: 'To route the upload through your application',
        c: 'To provide temporary direct access',
        d: 'To generate time-limited resource tokens',
        e: 'To issue a shared key the client keeps',
        f: 'To give full admin access to everyone',
        mmr: 280,
        tags: ["System Architecture & Design Patterns", "Integration & Messaging"],
        explanation: 'A narrow credential scoped to one object and one operation, valid for minutes, so the client ' +
            'talks to storage directly and nothing durable leaks. The near miss names the token. Options b and e are ' +
            'the two things this replaces: proxying wastes your bandwidth, and a shared key cannot be scoped, expired ' +
            'usefully or recalled.'
    },
    {
        setup: 'Five nodes must agree which one holds a lock while messages are dropped and delayed.',
        question: 'What is the main challenge with distributed consensus?',
        a: 'High storage overhead consistently',
        b: 'Keeping the log small on every node',
        c: 'Achieving agreement with failures',
        d: 'Balancing consistency with availability',
        e: 'Choosing how many nodes to run',
        f: 'Voting on which database is the best',
        mmr: 300,
        tags: ["Distributed Systems & Scalability"],
        explanation: 'Agreement is trivial when nothing fails, and the entire difficulty is reaching it while ' +
            'participants crash and messages vanish. The near miss names the availability cost that follows, since a ' +
            'majority must respond before anything is decided. This is why these algorithms are proved rather than ' +
            'invented, and why using an existing implementation is the correct instinct.'
    },
    {
        setup: 'Updates for one account must apply in order while other accounts process in parallel.',
        question: 'What is the purpose of the sequential convoy?',
        a: 'To improve system performance significantly',
        b: 'To process one message at a time overall',
        c: 'To ensure ordered message processing',
        d: 'To maintain ordering for correlated messages',
        e: 'To retry messages that arrive out of order',
        f: 'To process messages exactly at midnight',
        mmr: 290,
        tags: ["Integration & Messaging", "System Architecture & Design Patterns"],
        explanation: 'Order is preserved within a group and not between groups, which is exactly what the scenario ' +
            'wants and what makes it affordable. The near miss names the correlation that defines the groups. Option b ' +
            'is the expensive alternative: a single global order gives up all parallelism to guarantee something ' +
            'nobody asked for.'
    },
    {
        setup: 'Adding nodes to a cluster stops helping because they all contend for one shared disk.',
        question: 'What is the primary benefit of the shared-nothing architecture?',
        a: 'Reduced operational costs significantly',
        b: 'Stronger consistency guarantees between nodes',
        c: 'Linear scalability without contention',
        d: 'Each node scales independently',
        e: 'Simpler queries that span every node',
        f: 'To store data physically closer to the user',
        mmr: 285,
        tags: ["System Architecture & Design Patterns", "Distributed Systems & Scalability"],
        explanation: 'With nothing shared there is nothing to contend for, so adding a node adds capacity instead of ' +
            'adding pressure on a bottleneck, which is the ceiling the scenario has hit. The near miss names the ' +
            'independence. Options b and e are what you pay: consistency and cross-node queries become work you build ' +
            'rather than properties you inherit.'
    },
    {
        setup: 'A feature flag must be turned off during an incident and a deploy takes twenty minutes.',
        question: 'What is the main purpose of the runtime reconfiguration?',
        a: 'To improve security controls significantly',
        b: 'To restart the process when settings change',
        c: 'To change settings without restart',
        d: 'To update configuration dynamically',
        e: 'To keep settings inside the deployed artefact',
        f: 'To rewrite source code while the app is running',
        mmr: 275,
        tags: ["Deployment & Operations (DevOps)", "System Architecture & Design Patterns"],
        explanation: 'The application watches for changes and applies them in place, so mitigation is measured in ' +
            'seconds when it matters most. The near miss names the dynamic update. What comes with it is that a bad ' +
            'value now reaches production with no build to catch it, so validation, staged rollout and a way back are ' +
            'part of the pattern rather than refinements.'
    },
    {
        setup: 'A stream of events is composed through operators and one slow consumer causes memory to climb.',
        question: 'What is the primary challenge with reactive systems?',
        a: 'High storage overhead consistently',
        b: 'Running operators on multiple threads',
        c: 'Managing backpressure and complexity',
        d: 'Coordinating asynchronous data flows',
        e: 'Guaranteeing every event is delivered once',
        f: 'Making the UI blink randomly',
        mmr: 285,
        tags: ["System Architecture & Design Patterns", "Resilience & Reliability"],
        explanation: 'Backpressure is the specific failure in the scenario, and complexity is the general one: the ' +
            'control flow is spread across operators and callbacks, so a stack trace rarely tells you where the work ' +
            'came from. The near miss names the coordination. Both are the cost of composition, which is also what the ' +
            'style is for.'
    },
    {
        setup: 'Growth has passed what a single full deployment of the system can serve.',
        question: 'What is the purpose of the deployment stamps?',
        a: 'To improve security controls significantly',
        b: 'To promote one build through several environments',
        c: 'To scale by replicating entire stacks',
        d: 'To create isolated tenant deployments',
        e: 'To roll out a release region by region',
        f: 'To collect postage fees for network packets',
        mmr: 280,
        tags: ["Deployment & Operations (DevOps)", "Distributed Systems & Scalability"],
        explanation: 'Instead of scaling one instance of everything, you run several complete copies and assign tenants ' +
            'to them, so growth becomes adding a stamp. The near miss names the isolation each provides. One stamp is ' +
            'a blast radius, a deployment unit and a capacity unit at once, and the cost is operating many identical ' +
            'systems and routing correctly between them.'
    },
    {
        setup: 'Adding a fourth consumer of order events currently means changing the order service.',
        question: 'What is the main benefit of the event-driven architecture?',
        a: 'Improved system performance significantly',
        b: 'Simpler end-to-end debugging of a request',
        c: 'Loose coupling and scalability',
        d: 'Asynchronous communication between services',
        e: 'Guaranteed ordering of every event',
        f: 'Sending physical letters between servers',
        mmr: 280,
        tags: ["System Architecture & Design Patterns", "Integration & Messaging"],
        explanation: 'The publisher does not know who listens, so a fourth consumer subscribes and nothing upstream ' +
            'changes, which is the scenario. The near miss names the asynchrony delivering it. Options b and e are the ' +
            'costs stated as benefits: no single file describes the flow, and ordering across consumers is something ' +
            'you engineer rather than receive.'
    },
    {
        setup: 'Users in Asia, Europe and North America all reach one region and two of the three feel it.',
        question: 'What is the primary purpose of the geodes pattern?',
        a: 'To improve system performance significantly',
        b: 'To keep a standby region for disaster recovery',
        c: 'To deploy across multiple geographic regions',
        d: 'To provide low-latency global access',
        e: 'To cache static assets near each user',
        f: 'To collect precious rocks',
        mmr: 285,
        tags: ["Deployment & Operations (DevOps)", "Distributed Systems & Scalability"],
        explanation: 'Every region runs a complete active deployment serving its nearest users, so the round trip is ' +
            'short for all three rather than for one. The near miss names the outcome. Option b is active-passive, ' +
            'where the second region waits and proves nothing until needed, and option e helps only content that can ' +
            'be cached. The hard part here is the data, since writes now happen in several places.'
    },
    {
        setup: 'A user submits a form, is redirected to a list, and their new entry is not there yet.',
        question: 'What is the main challenge with CQRS?',
        a: 'High storage overhead consistently',
        b: 'Writing more code for the command side',
        c: 'Eventual consistency between read and write models',
        d: 'Synchronizing separate read and write stores',
        e: 'Choosing a database for each side',
        f: 'Making sure all clocks show the same time',
        mmr: 290,
        tags: ["System Architecture & Design Patterns", "Data Management & Persistence"],
        explanation: 'The read model is updated after the write, so there is a window where the two disagree, and the ' +
            'scenario is a user standing in it. The near miss names the synchronisation producing that gap. The ' +
            'interface has to account for it, by waiting, by showing the submitted value optimistically, or by telling ' +
            'the user the change is pending.'
    },
    {
        setup: 'An orchestrator needs to know when an instance may take traffic and when to replace it.',
        question: 'What is the purpose of the health endpoint monitoring?',
        a: 'To improve system performance significantly',
        b: 'To expose metrics for dashboards and alerts',
        c: 'To verify service health and availability',
        d: 'To enable automated health checks',
        e: 'To record every request the service handles',
        f: 'To check the temperature of the CPU manually',
        mmr: 265,
        tags: ["Observability & Performance", "Resilience & Reliability"],
        explanation: 'The service answers a question about itself that an external system can act on automatically, ' +
            'which is what the scenario needs. The near miss names the automation. Keep liveness and readiness apart: ' +
            'liveness failing should mean replace me, readiness failing should mean pause traffic, and treating them ' +
            'as one gets briefly busy services killed and restarted.'
    },
    {
        setup: 'A watch app, a mobile app and a desktop app all consume one general-purpose API and none fits.',
        question: 'What is the primary benefit of the backends for frontends?',
        a: 'Reduced operational costs significantly',
        b: 'One contract every client shares',
        c: 'Tailored APIs for different clients',
        d: 'Custom backend per UI without generic API',
        e: 'Letting clients query for any shape they need',
        f: 'Writing backend code in HTML',
        mmr: 280,
        tags: ["Microservices & Service Communication", "Integration & Messaging"],
        explanation: 'Each client gets a backend shaped for it and owned by the team that owns the client, so a change ' +
            'for the watch cannot break the desktop. The near miss names the removal of the generic middle. Option b is ' +
            'the situation being escaped, and option e is GraphQL, the other answer to the same problem: one flexible ' +
            'endpoint instead of several specific ones. The cost here is duplication between backends.'
    },
    {
        setup: 'Fifteen small services each occupy a dedicated machine running at five percent utilisation.',
        question: 'What is the main purpose of the compute resource consolidation?',
        a: 'To improve security controls significantly',
        b: 'To reduce how many services exist',
        c: 'To optimize resource utilization',
        d: 'To reduce infrastructure through sharing',
        e: 'To move everything onto one large machine',
        f: 'To fire the DevOps team',
        mmr: 275,
        tags: ["Observability & Performance", "System Architecture & Design Patterns"],
        explanation: 'Compatible workloads share hosts so you pay for capacity you use rather than capacity you ' +
            'reserved, which is the waste described. The near miss names the saving. Option e overshoots: the pattern ' +
            'is about density, not about collapsing everything into one place, because co-located workloads can ' +
            'interfere and isolation is what you are spending.'
    },
    {
        setup: 'A failed request left traces in nine services and none of the log lines reference each other.',
        question: 'What is the primary challenge with distributed logging?',
        a: 'High storage costs consistently',
        b: 'Agreeing on one log format across teams',
        c: 'Correlation and aggregation at scale',
        d: 'Linking logs across service boundaries',
        e: 'Shipping logs off each machine reliably',
        f: 'Selling log data to advertisers',
        mmr: 280,
        tags: ["Observability & Performance", "Distributed Systems & Scalability"],
        explanation: 'Collecting and storing are solved problems with known tools; connecting one request\'s lines ' +
            'across services is not, unless something threaded an identifier through every hop. The near miss names ' +
            'that linking. Options b and e are real tasks that make correlation possible and do not achieve it, which ' +
            'is why they are the plausible wrong answers.'
    },
    {
        setup: 'The write side stores normalised orders and a screen needs one wide row per order.',
        question: 'What is the purpose of the materialized view in CQRS?',
        a: 'To improve security controls significantly',
        b: 'To keep the read and write models identical',
        c: 'To optimize queries on the read side',
        d: 'To denormalize data for query performance',
        e: 'To recompute the projection on every read',
        f: 'To print database schemas on paper',
        mmr: 285,
        tags: ["Data Management & Persistence", "Observability & Performance"],
        explanation: 'The read side is built and stored in the shape the screen wants, so a query is a lookup rather ' +
            'than a join across the write model. The near miss names the denormalisation. Options b and e each remove ' +
            'the point: identical models are not CQRS, and recomputing per read is an ordinary view. The cost is the ' +
            'lag between the write and the projection.'
    },
    {
        setup: 'A rewrite was attempted once, ran two years and was cancelled before anything shipped.',
        question: 'What is the main benefit of the strangler fig migration?',
        a: 'Improved system performance significantly',
        b: 'A single planned cutover date',
        c: 'Incremental replacement with minimal risk',
        d: 'Migrating piece-by-piece without big bang',
        e: 'Running both systems permanently in parallel',
        f: 'Hiding legacy code in a dark room',
        mmr: 280,
        tags: ["System Architecture & Design Patterns", "Deployment & Operations (DevOps)"],
        explanation: 'Value ships throughout and each step is small enough to reverse, so the project cannot fail ' +
            'entirely the way the scenario did. The near miss names the absence of a big bang. Option b is what the ' +
            'failed attempt offered: one date concentrating every unknown, which is the risk being dismantled here ' +
            'rather than managed.'
    },
    {
        setup: 'Billing, shipping and analytics all need to know when an order is placed.',
        question: 'What is the primary purpose of the publisher-subscriber?',
        a: 'To improve system performance significantly',
        b: 'To deliver each message to one worker',
        c: 'To decouple event producers from consumers',
        d: 'To enable one-to-many event distribution',
        e: 'To guarantee subscribers process in order',
        f: 'To force consumers to watch ads',
        mmr: 270,
        tags: ["Integration & Messaging", "System Architecture & Design Patterns"],
        explanation: 'The order service announces the fact and never learns who cares, so a fourth subscriber appears ' +
            'without it changing. The near miss names the one-to-many shape. Option b is competing consumers, the ' +
            'contrast worth holding: a copy each here, one copy total there. Ordering across subscribers is engineered ' +
            'rather than given.'
    },
    {
        setup: 'Every service has passing unit tests and the checkout flow still breaks between two of them.',
        question: 'What is the main challenge with microservices testing?',
        a: 'High storage overhead consistently',
        b: 'Running the unit tests quickly enough',
        c: 'Testing interactions and end-to-end scenarios',
        d: 'Verifying behavior across service boundaries',
        e: 'Keeping test data consistent in one database',
        f: 'Writing 100% test coverage for every file',
        mmr: 285,
        tags: ["Microservices & Service Communication", "Resilience & Reliability"],
        explanation: 'Isolation makes each service testable and leaves the seams between them untested, which is ' +
            'exactly the scenario. The near miss names the boundary. Full end-to-end suites cover it and are slow and ' +
            'flaky at this scale, which is why contract testing exists: each side verifies its half of the agreement ' +
            'without both being run together.'
    },
    {
        setup: 'A request triggers a job lasting several minutes and the caller cannot wait on the connection.',
        question: 'What is the purpose of the async request-reply?',
        a: 'To improve security controls significantly',
        b: 'To hold the connection open until completion',
        c: 'To handle long-running operations asynchronously',
        d: 'To enable non-blocking request processing',
        e: 'To run the job on a nightly schedule instead',
        f: 'To completely ignore user requests',
        mmr: 280,
        tags: ["Integration & Messaging", "Resilience & Reliability"],
        explanation: 'Accept, acknowledge with an identifier and a status location, and let the client poll or receive ' +
            'a callback, so no connection is held for minutes and a client disconnect does not lose the work. The near ' +
            'miss names the non-blocking property. The contract grows accordingly: status endpoints, terminal states ' +
            'and a way to fetch the result.'
    },
    {
        setup: 'A service keeps state on local disk and cannot be moved between machines or scaled out.',
        question: 'What is the primary benefit of the twelve-factor app methodology?',
        a: 'Improved system performance significantly',
        b: 'A prescribed framework for every application',
        c: 'Portable and scalable cloud-native applications',
        d: 'Building apps suited for cloud platforms',
        e: 'Creating an app that takes exactly 12 seconds to run',
        f: 'Writing code using only 12 functions',
        mmr: 275,
        tags: ["System Architecture & Design Patterns", "Deployment & Operations (DevOps)"],
        explanation: 'The factors push toward statelessness, configuration in the environment and disposable ' +
            'processes, which together make an application something a platform can move, restart and replicate ' +
            'freely. The scenario breaks the first of those. The near miss names the target. It is a set of ' +
            'constraints rather than a framework, which is what option b mistakes it for.'
    },
    {
        setup: 'A table has outgrown the largest available machine and adding replicas has not helped.',
        question: 'What is the main purpose of the sharding strategy?',
        a: 'To improve security controls significantly',
        b: 'To keep a complete copy on each node',
        c: 'To partition data for horizontal scaling',
        d: 'To distribute data across multiple databases',
        e: 'To archive older rows to cheaper storage',
        f: 'To merge all tables into one',
        mmr: 280,
        tags: ["Data Management & Persistence", "Distributed Systems & Scalability"],
        explanation: 'Each shard holds a subset, so capacity grows with shard count, which replication cannot do ' +
            'because every replica holds everything. That is why the scenario needed this rather than more replicas. ' +
            'The near miss names the distribution. The price is the shard key: queries without it fan out to every ' +
            'shard, and cross-shard joins and transactions become difficult or unavailable.'
    },
    {
        setup: 'A price changes in the database and four cache nodes keep serving the previous value.',
        question: 'What is the primary challenge with distributed caching?',
        a: 'High storage overhead consistently',
        b: 'Choosing how large each cache node should be',
        c: 'Cache coherence and invalidation',
        d: 'Coordinating cache updates across nodes',
        e: 'Deciding which eviction policy to use',
        f: 'Using tape drives for fast retrieval',
        mmr: 280,
        tags: ["Distributed Systems & Scalability", "Observability & Performance"],
        explanation: 'Knowing a value changed is easy; making four independent nodes agree that it has is not, and it ' +
            'gets worse as nodes multiply. The near miss names the coordination. Sizing and eviction are real decisions ' +
            'with known answers, which is what makes them tempting: invalidation has no general solution, which is why ' +
            'it is the challenge people quote.'
    },
    {
        setup: 'Each service implements its own TLS termination and token validation, slightly differently.',
        question: 'What is the purpose of the gateway offloading?',
        a: 'To improve system performance significantly',
        b: 'To combine several backend calls into one',
        c: 'To centralize concerns shared by services',
        d: 'To move shared functionality to gateway',
        e: 'To choose which service handles each path',
        f: 'To block all incoming traffic',
        mmr: 275,
        tags: ["Microservices & Service Communication", "System Architecture & Design Patterns"],
        explanation: 'Work every service needs and none should own moves to the edge, so it is implemented once, ' +
            'consistently, and can use specialised hardware for things like TLS. The near miss names the movement. ' +
            'Options b and e are the sibling gateway patterns, aggregation and routing, which the same component ' +
            'usually performs and which are named separately on purpose.'
    },
    {
        setup: 'Records are partitioned by account id and support needs to look people up by phone number.',
        question: 'What is the main benefit of the index table pattern?',
        a: 'Enhanced security controls significantly',
        b: 'Less storage than the base table uses',
        c: 'Efficient queries on alternate keys',
        d: 'Creating secondary access paths',
        e: 'Caching the answers to frequent lookups',
        f: 'To physically index books in a library',
        mmr: 280,
        tags: ["Data Management & Persistence", "Observability & Performance"],
        explanation: 'A second structure keyed by phone number points back to the records, so a lookup stops scanning ' +
            'every partition. The near miss names the alternate path. Option b has the cost backwards, since the index ' +
            'is additional storage, and option e is a cache, which helps repeated identical questions rather than ' +
            'giving a new way in.'
    },
    {
        setup: 'A traffic spike is about to exhaust the service and degrade it for every user.',
        question: 'What is the primary purpose of the throttling pattern?',
        a: 'To improve security controls significantly',
        b: 'To queue the excess until capacity returns',
        c: 'To control consumption and prevent overload',
        d: 'To limit request rates',
        e: 'To add instances while the spike lasts',
        f: 'To make the internet slower on purpose',
        mmr: 270,
        tags: ["Resilience & Reliability"],
        explanation: 'Serving fewer requests well beats serving all of them badly, so consumption is capped rather than ' +
            'the system collapsing. The near miss names the rate limiting that implements it. Options b and e are the ' +
            'alternatives when the work can wait or capacity can grow in time; under a sudden spike a queue that never ' +
            'drains becomes a slower outage.'
    },
    {
        setup: 'Four services now use four different databases and each needs its own backups and expertise.',
        question: 'What is the main challenge with polyglot persistence?',
        a: 'High storage costs consistently',
        b: 'Writing queries in several dialects',
        c: 'Operational complexity and data consistency',
        d: 'Managing multiple database technologies',
        e: 'Choosing which database each service uses',
        f: 'Using a different database for every single user',
        mmr: 285,
        tags: ["Data Management & Persistence", "Distributed Systems & Scalability"],
        explanation: 'Every engine added is another thing to run, back up, monitor, upgrade and hire for, and keeping ' +
            'data consistent across them is work no single engine has to do. The near miss names the management ' +
            'burden. Option e is the interesting decision and the cheap part; the bill arrives afterwards, which is ' +
            'why the choice should be per problem rather than per preference.'
    },
    {
        setup: 'Your code checks the cache, and on a miss reads the database and stores what it found.',
        question: 'What is the purpose of the cache-aside pattern?',
        a: 'To improve security controls significantly',
        b: 'To write to the cache and store together',
        c: 'To load cache on-demand from data store',
        d: 'Application manages cache directly',
        e: 'To fill the cache before any request arrives',
        f: 'Storing data in an off-site physical location',
        mmr: 270,
        tags: ["Observability & Performance", "System Architecture & Design Patterns"],
        explanation: 'Only requested data is cached, so the cache holds what is actually used rather than everything, ' +
            'and the application owns the logic. The near miss names that ownership, which is the source of both its ' +
            'flexibility and its bugs. Option b is write-through and option e is cache warming, the two neighbours ' +
            'this is usually contrasted with.'
    },
    {
        setup: 'Every dashboard is green and a customer reports that checkout has been failing for an hour.',
        question: 'What is the primary benefit of observability over monitoring?',
        a: 'Reduced operational costs significantly',
        b: 'Fewer alerts reaching the on-call engineer',
        c: 'Understanding system behavior from outputs',
        d: 'Inferring internal state from external signals',
        e: 'Collecting more metrics than before',
        f: 'Listening to the hard drive spin',
        mmr: 280,
        tags: ["Observability & Performance", "Deployment & Operations (DevOps)"],
        explanation: 'Monitoring answers questions you thought of in advance, which is why the dashboards are green ' +
            'for a failure nobody predicted. Observability is the property of being able to ask a new question of the ' +
            'data you already have. The near miss states that as inference. Option e is the common misreading: more ' +
            'metrics of the same kind still only answers the old questions.'
    }
];

export default seniorDevQuestions;
