const midLevelDevQuestions = [
    {
        question: 'What is the main difference between SQL and NoSQL databases?',
        a: 'SQL is faster than NoSQL',
        b: 'NoSQL is newer than SQL',
        c: 'SQL uses structured schemas while NoSQL is schema-flexible',
        d: 'SQL uses fixed schemas while NoSQL is schema-flexible',
        mmr: 150,
        tags: ["database", "architecture", "comparison"]
    },
    {
        question: 'What is the purpose of dependency injection?',
        a: 'To speed up code execution',
        b: 'To optimize performance',
        c: 'To decouple components and improve testability',
        d: 'To decouple components and enable testability',
        mmr: 160,
        tags: ["design-patterns", "dependency-injection", "architecture"]
    },
    {
        question: 'What does the SOLID principle "S" stand for?',
        a: 'System Design',
        b: 'Secure Operations',
        c: 'Single Responsibility Principle',
        d: 'Single Responsibility Pattern',
        mmr: 155,
        tags: ["solid", "design-principles", "architecture"]
    },
    {
        question: 'What is the difference between authentication and authorization?',
        a: 'They are the same thing',
        b: 'Authorization happens before authentication',
        c: 'Authentication verifies identity, authorization verifies permissions',
        d: 'Authentication verifies identity, authorization checks permissions',
        mmr: 145,
        tags: ["security", "auth", "fundamentals"]
    },
    {
        question: 'What is a closure in JavaScript?',
        a: 'A way to close browser windows',
        b: 'A function scope pattern',
        c: 'A function that has access to its outer scope even after the outer function returns',
        d: 'A function that retains access to its outer scope after the outer function returns',
        mmr: 165,
        tags: ["javascript", "closures", "scope"]
    },
    {
        question: 'What is the purpose of Docker containers?',
        a: 'To store database records',
        b: 'To isolate applications',
        c: 'To package applications with their dependencies for consistent deployment',
        d: 'To package applications with dependencies for consistent deployment',
        mmr: 170,
        tags: ["docker", "containers", "devops"]
    },
    {
        question: 'What is the CAP theorem in distributed systems?',
        a: 'Code, API, Protocol',
        b: 'Create, Alter, Purge',
        c: 'Consistency, Availability, Partition tolerance',
        d: 'Consistency, Availability, Partition-tolerance',
        mmr: 180,
        tags: ["distributed-systems", "cap-theorem", "architecture"]
    },
    {
        question: 'What is the difference between PUT and PATCH HTTP methods?',
        a: 'They are identical',
        b: 'PATCH is faster than PUT',
        c: 'PUT replaces entire resource, PATCH partially updates it',
        d: 'PUT replaces the entire resource, PATCH updates it partially',
        mmr: 150,
        tags: ["http", "rest", "api"]
    },
    {
        question: 'What is memoization in programming?',
        a: 'Writing code documentation',
        b: 'Storing computed values',
        c: 'Caching function results to avoid repeated calculations',
        d: 'Caching function results to prevent repeated calculations',
        mmr: 165,
        tags: ["optimization", "caching", "algorithms"]
    },
    {
        question: 'What is the purpose of a load balancer?',
        a: 'To compress files',
        b: 'To manage server traffic',
        c: 'To distribute network traffic across multiple servers',
        d: 'To distribute traffic across multiple servers',
        mmr: 160,
        tags: ["networking", "load-balancing", "scalability"]
    },
    {
        question: 'What is the difference between Promise.all() and Promise.race()?',
        a: 'They do the same thing',
        b: 'Promise.race() is deprecated',
        c: 'Promise.all() waits for all promises, Promise.race() resolves when the first promise settles',
        d: 'Promise.all() waits for all, Promise.race() resolves when first promise settles',
        mmr: 170,
        tags: ["javascript", "promises", "async"]
    },
    {
        question: 'What is the purpose of indexing in databases?',
        a: 'To count records',
        b: 'To organize data',
        c: 'To improve query performance by creating data structures for faster lookups',
        d: 'To improve query performance by creating structures for faster lookups',
        mmr: 155,
        tags: ["database", "indexing", "performance"]
    },
    {
        question: 'What is the Observer pattern?',
        a: 'A debugging technique',
        b: 'A notification system',
        c: 'A pattern where objects subscribe to and receive notifications from a subject',
        d: 'A pattern where objects subscribe and receive notifications from a subject',
        mmr: 165,
        tags: ["design-patterns", "observer", "architecture"]
    },
    {
        question: 'What is the difference between cookies and localStorage?',
        a: 'Cookies are faster',
        b: 'localStorage is older technology',
        c: 'Cookies are sent with HTTP requests, localStorage is client-side only',
        d: 'Cookies are sent with requests, localStorage is client-side only',
        mmr: 150,
        tags: ["browser", "storage", "web-development"]
    },
    {
        question: 'What is a race condition?',
        a: 'When code runs too fast',
        b: 'A timing issue in code',
        c: 'When multiple processes access shared resources concurrently causing unpredictable results',
        d: 'When processes access shared resources concurrently causing unpredictable results',
        mmr: 175,
        tags: ["concurrency", "threading", "bugs"]
    },
    {
        question: 'What is the purpose of middleware in web frameworks?',
        a: 'To store data',
        b: 'To handle requests',
        c: 'To process requests before they reach route handlers',
        d: 'To process requests before reaching route handlers',
        mmr: 160,
        tags: ["web-frameworks", "middleware", "architecture"]
    },
    {
        question: 'What is the difference between abstract classes and interfaces?',
        a: 'Abstract classes are faster',
        b: 'Interfaces are deprecated',
        c: 'Abstract classes can have implementation, interfaces define contracts only',
        d: 'Abstract classes can have implementations, interfaces define contracts only',
        mmr: 170,
        tags: ["oop", "abstraction", "interfaces"]
    },
    {
        question: 'What is a deadlock in concurrent programming?',
        a: 'When a program crashes',
        b: 'When processes block each other',
        c: 'When two or more processes wait indefinitely for each other to release resources',
        d: 'When processes wait indefinitely for each other to release resources',
        mmr: 180,
        tags: ["concurrency", "deadlock", "threading"]
    },
    {
        question: 'What is the purpose of connection pooling?',
        a: 'To pool user connections',
        b: 'To manage database connections',
        c: 'To reuse database connections for better performance',
        d: 'To reuse connections for better performance',
        mmr: 165,
        tags: ["database", "connection-pooling", "performance"]
    },
    {
        question: 'What is the difference between horizontal and vertical scaling?',
        a: 'Horizontal is cheaper',
        b: 'Vertical is newer',
        c: 'Horizontal adds more machines, vertical increases resources of existing machines',
        d: 'Horizontal adds machines, vertical increases resources of existing machines',
        mmr: 160,
        tags: ["scalability", "architecture", "infrastructure"]
    },
    {
        question: 'What is the purpose of debouncing in JavaScript?',
        a: 'To fix bugs',
        b: 'To control function execution',
        c: 'To limit the rate at which a function is called',
        d: 'To limit the rate a function is called',
        mmr: 170,
        tags: ["javascript", "debouncing", "performance"]
    },
    {
        question: 'What is a service mesh in microservices architecture?',
        a: 'A type of database',
        b: 'A communication layer',
        c: 'An infrastructure layer that handles service-to-service communication',
        d: 'An infrastructure layer handling service-to-service communication',
        mmr: 185,
        tags: ["microservices", "service-mesh", "architecture"]
    },
    {
        question: 'What is the difference between optimistic and pessimistic locking?',
        a: 'Optimistic is faster',
        b: 'Pessimistic is deprecated',
        c: 'Optimistic assumes conflicts are rare, pessimistic locks resources immediately',
        d: 'Optimistic assumes rare conflicts, pessimistic locks resources immediately',
        mmr: 175,
        tags: ["database", "locking", "concurrency"]
    },
    {
        question: 'What is the purpose of a reverse proxy?',
        a: 'To reverse code',
        b: 'To forward requests',
        c: 'To sit in front of web servers and forward client requests',
        d: 'To sit before web servers and forward client requests',
        mmr: 165,
        tags: ["networking", "proxy", "infrastructure"]
    },
    {
        question: 'What is the Singleton pattern?',
        a: 'A pattern for single files',
        b: 'A class instantiation pattern',
        c: 'A pattern that restricts instantiation of a class to one instance',
        d: 'A pattern that limits instantiation of a class to one instance',
        mmr: 160,
        tags: ["design-patterns", "singleton", "architecture"]
    },
    {
        question: 'What is eventual consistency in distributed systems?',
        a: 'Data is always consistent',
        b: 'Data synchronizes over time',
        c: 'Data becomes consistent over time if no new updates are made',
        d: 'Data becomes consistent over time without new updates',
        mmr: 180,
        tags: ["distributed-systems", "consistency", "architecture"]
    },
    {
        question: 'What is the purpose of a Content Delivery Network (CDN)?',
        a: 'To store databases',
        b: 'To cache content',
        c: 'To distribute content across geographically dispersed servers for faster delivery',
        d: 'To distribute content across dispersed servers for faster delivery',
        mmr: 155,
        tags: ["cdn", "networking", "performance"]
    },
    {
        question: 'What is the difference between stateful and stateless applications?',
        a: 'Stateful is faster',
        b: 'Stateless is older',
        c: 'Stateful maintains session data, stateless does not retain client state between requests',
        d: 'Stateful maintains session data, stateless does not retain state between requests',
        mmr: 165,
        tags: ["architecture", "state-management", "web-development"]
    },
    {
        question: 'What is the Factory pattern?',
        a: 'A pattern for manufacturing',
        b: 'An object creation pattern',
        c: 'A pattern that provides an interface for creating objects without specifying exact classes',
        d: 'A pattern that provides an interface for creating objects without specifying classes',
        mmr: 165,
        tags: ["design-patterns", "factory", "architecture"]
    },
    {
        question: 'What is the purpose of message queues?',
        a: 'To queue database queries',
        b: 'To buffer messages',
        c: 'To enable asynchronous communication between services',
        d: 'To enable async communication between services',
        mmr: 175,
        tags: ["message-queues", "async", "architecture"]
    },
    {
        question: 'What is the difference between authentication tokens and session cookies?',
        a: 'Tokens are slower',
        b: 'Cookies are more secure',
        c: 'Tokens are stateless and can be used across domains, cookies are stateful',
        d: 'Tokens are stateless and cross-domain, cookies are stateful',
        mmr: 170,
        tags: ["security", "auth", "web-development"]
    },
    {
        question: 'What is the Strategy pattern?',
        a: 'A planning methodology',
        b: 'An algorithm pattern',
        c: 'A pattern that defines a family of algorithms and makes them interchangeable',
        d: 'A pattern that defines a family of algorithms making them interchangeable',
        mmr: 170,
        tags: ["design-patterns", "strategy", "architecture"]
    },
    {
        question: 'What is the purpose of database normalization?',
        a: 'To make data normal',
        b: 'To structure data efficiently',
        c: 'To organize data to reduce redundancy and improve integrity',
        d: 'To organize data to reduce redundancy and maintain integrity',
        mmr: 160,
        tags: ["database", "normalization", "design"]
    },
    {
        question: 'What is a webhook?',
        a: 'A fishing tool',
        b: 'An API callback',
        c: 'An HTTP callback that sends real-time data to other applications',
        d: 'An HTTP callback sending real-time data to other applications',
        mmr: 155,
        tags: ["webhooks", "api", "integration"]
    },
    {
        question: 'What is the difference between shallow copy and deep copy?',
        a: 'Shallow is faster',
        b: 'Deep is deprecated',
        c: 'Shallow copies references, deep copies create independent copies of nested objects',
        d: 'Shallow copies references, deep copies create independent nested copies',
        mmr: 165,
        tags: ["programming", "data-structures", "memory"]
    },
    {
        question: 'What is the purpose of database transactions?',
        a: 'To transfer money',
        b: 'To group operations',
        c: 'To group operations that must succeed or fail together atomically',
        d: 'To ensure operations succeed or fail together atomically',
        mmr: 170,
        tags: ["database", "transactions", "acid"]
    },
    {
        question: 'What is the Adapter pattern?',
        a: 'A hardware adapter',
        b: 'An interface converter',
        c: 'A pattern that allows incompatible interfaces to work together',
        d: 'A pattern allowing incompatible interfaces to work together',
        mmr: 165,
        tags: ["design-patterns", "adapter", "architecture"]
    },
    {
        question: 'What is the purpose of circuit breakers in microservices?',
        a: 'To break code',
        b: 'To handle service failures',
        c: 'To prevent cascading failures by stopping calls to failing services',
        d: 'To prevent cascading failures by stopping calls to failed services',
        mmr: 185,
        tags: ["microservices", "circuit-breaker", "resilience"]
    },
    {
        question: 'What is the difference between encryption and hashing?',
        a: 'Encryption is faster',
        b: 'Hashing is newer',
        c: 'Encryption is reversible, hashing is one-way',
        d: 'Encryption is two-way, hashing is one-way',
        mmr: 160,
        tags: ["security", "cryptography", "fundamentals"]
    },
    {
        question: 'What is the Decorator pattern?',
        a: 'A pattern for UI design',
        b: 'A behavior extension pattern',
        c: 'A pattern that adds behavior to objects dynamically without altering their structure',
        d: 'A pattern that adds behavior to objects dynamically without changing structure',
        mmr: 170,
        tags: ["design-patterns", "decorator", "architecture"]
    },
    {
        question: 'What is the purpose of caching strategies like LRU?',
        a: 'To cache everything',
        b: 'To manage cache size',
        c: 'To determine which items to evict when cache is full',
        d: 'To determine items to evict when cache is full',
        mmr: 175,
        tags: ["caching", "algorithms", "performance"]
    },
    {
        question: 'What is the difference between synchronous and asynchronous replication?',
        a: 'Synchronous is faster',
        b: 'Asynchronous is older',
        c: 'Synchronous waits for replication to complete, asynchronous does not',
        d: 'Synchronous waits for replication completion, asynchronous does not',
        mmr: 175,
        tags: ["database", "replication", "distributed-systems"]
    },
    {
        question: 'What is the Command pattern?',
        a: 'A pattern for terminal commands',
        b: 'A request encapsulation pattern',
        c: 'A pattern that encapsulates requests as objects',
        d: 'A pattern encapsulating requests as objects',
        mmr: 170,
        tags: ["design-patterns", "command", "architecture"]
    },
    {
        question: 'What is the purpose of rate limiting?',
        a: 'To limit file sizes',
        b: 'To throttle requests',
        c: 'To control the number of requests a client can make in a time period',
        d: 'To control the requests a client can make in a time period',
        mmr: 165,
        tags: ["api", "rate-limiting", "security"]
    },
    {
        question: 'What is the difference between mocking and stubbing in testing?',
        a: 'Mocking is newer',
        b: 'Stubbing is deprecated',
        c: 'Mocks verify interactions, stubs provide canned responses',
        d: 'Mocks verify interactions, stubs provide preset responses',
        mmr: 170,
        tags: ["testing", "mocking", "unit-tests"]
    },
    {
        question: 'What is the Repository pattern?',
        a: 'A Git pattern',
        b: 'A data access pattern',
        c: 'A pattern that mediates between domain and data mapping layers',
        d: 'A pattern mediating between domain and data mapping layers',
        mmr: 165,
        tags: ["design-patterns", "repository", "architecture"]
    },
    {
        question: 'What is the purpose of Blue-Green deployment?',
        a: 'To change colors',
        b: 'To reduce deployment risk',
        c: 'To minimize downtime by running two identical production environments',
        d: 'To minimize downtime by maintaining two identical production environments',
        mmr: 175,
        tags: ["devops", "deployment", "strategies"]
    },
    {
        question: 'What is the difference between REST and GraphQL?',
        a: 'REST is newer',
        b: 'GraphQL is faster',
        c: 'REST uses fixed endpoints, GraphQL allows clients to request specific data',
        d: 'REST uses fixed endpoints, GraphQL lets clients request specific data',
        mmr: 170,
        tags: ["api", "rest", "graphql"]
    },
    {
        question: 'What is the Proxy pattern?',
        a: 'A network proxy',
        b: 'An access control pattern',
        c: 'A pattern that provides a surrogate or placeholder for another object',
        d: 'A pattern providing a surrogate or placeholder for another object',
        mmr: 165,
        tags: ["design-patterns", "proxy", "architecture"]
    },
    {
        question: 'What is the purpose of database sharding?',
        a: 'To delete data',
        b: 'To partition data',
        c: 'To horizontally partition data across multiple databases',
        d: 'To partition data horizontally across multiple databases',
        mmr: 180,
        tags: ["database", "sharding", "scalability"]
    },
    {
        question: 'What is idempotency in API design?',
        a: 'APIs that return the same data',
        b: 'APIs with consistent results',
        c: 'Operations that produce the same result regardless of how many times they are called',
        d: 'Operations producing the same result regardless of how many times called',
        mmr: 175,
        tags: ["api", "idempotency", "design"]
    },
    {
        question: 'What is the Chain of Responsibility pattern?',
        a: 'A leadership pattern',
        b: 'A request handling pattern',
        c: 'A pattern where request is passed along a chain of handlers',
        d: 'A pattern where requests are passed along a chain of handlers',
        mmr: 170,
        tags: ["design-patterns", "chain-of-responsibility", "architecture"]
    },
    {
        question: 'What is the purpose of database views?',
        a: 'To view database structure',
        b: 'To simplify queries',
        c: 'To create virtual tables based on queries',
        d: 'To create virtual tables from queries',
        mmr: 160,
        tags: ["database", "views", "sql"]
    },
    {
        question: 'What is the difference between TCP and UDP?',
        a: 'TCP is faster',
        b: 'UDP is newer',
        c: 'TCP is connection-oriented and reliable, UDP is connectionless and faster',
        d: 'TCP is connection-based and reliable, UDP is connectionless and faster',
        mmr: 165,
        tags: ["networking", "protocols", "tcp-udp"]
    },
    {
        question: 'What is the Template Method pattern?',
        a: 'A pattern for templates',
        b: 'An algorithm pattern',
        c: 'A pattern that defines algorithm skeleton in base class with steps implemented by subclasses',
        d: 'A pattern defining algorithm skeleton in base class with subclass implementations',
        mmr: 170,
        tags: ["design-patterns", "template-method", "architecture"]
    },
    {
        question: 'What is the purpose of database stored procedures?',
        a: 'To store data',
        b: 'To execute database logic',
        c: 'To execute precompiled SQL code on the database server',
        d: 'To execute compiled SQL code on the database server',
        mmr: 165,
        tags: ["database", "stored-procedures", "sql"]
    },
    {
        question: 'What is the difference between composition and inheritance?',
        a: 'Composition is faster',
        b: 'Inheritance is newer',
        c: 'Composition builds objects by combining others, inheritance creates hierarchies',
        d: 'Composition combines objects, inheritance creates hierarchies',
        mmr: 170,
        tags: ["oop", "composition", "inheritance"]
    },
    {
        question: 'What is the State pattern?',
        a: 'A pattern for state management',
        b: 'A behavior pattern',
        c: 'A pattern where object behavior changes when its internal state changes',
        d: 'A pattern where object behavior changes when internal state changes',
        mmr: 170,
        tags: ["design-patterns", "state", "architecture"]
    },
    {
        question: 'What is the purpose of API versioning?',
        a: 'To track API usage',
        b: 'To manage API changes',
        c: 'To maintain backward compatibility while evolving APIs',
        d: 'To maintain backwards compatibility while evolving APIs',
        mmr: 160,
        tags: ["api", "versioning", "design"]
    },
    {
        question: 'What is the difference between white-box and black-box testing?',
        a: 'White-box is automated',
        b: 'Black-box is deprecated',
        c: 'White-box tests internal structure, black-box tests functionality without knowing internals',
        d: 'White-box tests internal structure, black-box tests functionality without internals',
        mmr: 165,
        tags: ["testing", "qa", "methodologies"]
    },
    {
        question: 'What is the Visitor pattern?',
        a: 'A pattern for tracking visitors',
        b: 'An algorithm pattern',
        c: 'A pattern that separates algorithms from objects they operate on',
        d: 'A pattern separating algorithms from objects they operate on',
        mmr: 175,
        tags: ["design-patterns", "visitor", "architecture"]
    },
    {
        question: 'What is the purpose of database triggers?',
        a: 'To start databases',
        b: 'To automate database actions',
        c: 'To automatically execute code in response to database events',
        d: 'To execute code automatically in response to database events',
        mmr: 165,
        tags: ["database", "triggers", "automation"]
    },
    {
        question: 'What is the difference between cookies, sessionStorage, and localStorage?',
        a: 'Cookies are fastest',
        b: 'localStorage is oldest',
        c: 'Cookies sent to server, sessionStorage per-tab, localStorage persistent',
        d: 'Cookies sent to server, sessionStorage tab-scoped, localStorage persistent',
        mmr: 160,
        tags: ["browser", "storage", "web-development"]
    },
    {
        question: 'What is the Mediator pattern?',
        a: 'A conflict resolution pattern',
        b: 'A communication pattern',
        c: 'A pattern that reduces coupling by centralizing complex communications',
        d: 'A pattern reducing coupling by centralizing complex communications',
        mmr: 170,
        tags: ["design-patterns", "mediator", "architecture"]
    },
    {
        question: 'What is the purpose of containerization vs virtualization?',
        a: 'Containers are older',
        b: 'VMs are lightweight',
        c: 'Containers share OS kernel, VMs include full OS',
        d: 'Containers share OS kernel, VMs contain full OS',
        mmr: 175,
        tags: ["containers", "virtualization", "infrastructure"]
    },
    {
        question: 'What is CORS and why is it important?',
        a: 'A database protocol',
        b: 'A cross-origin policy',
        c: 'A security mechanism that allows or restricts cross-origin requests',
        d: 'A security mechanism allowing or restricting cross-origin requests',
        mmr: 165,
        tags: ["security", "cors", "web-development"]
    },
    {
        question: 'What is the Memento pattern?',
        a: 'A memory management pattern',
        b: 'A state capture pattern',
        c: 'A pattern that captures and restores object state',
        d: 'A pattern capturing and restoring object state',
        mmr: 170,
        tags: ["design-patterns", "memento", "architecture"]
    },
    {
        question: 'What is the purpose of database foreign keys?',
        a: 'To encrypt data',
        b: 'To link tables',
        c: 'To enforce referential integrity between tables',
        d: 'To maintain referential integrity between tables',
        mmr: 155,
        tags: ["database", "foreign-keys", "relationships"]
    },
    {
        question: 'What is the difference between OAuth and JWT?',
        a: 'OAuth is a token',
        b: 'JWT is a protocol',
        c: 'OAuth is an authorization framework, JWT is a token format',
        d: 'OAuth is an auth framework, JWT is a token format',
        mmr: 175,
        tags: ["security", "oauth", "jwt"]
    },
    {
        question: 'What is the Interpreter pattern?',
        a: 'A translation pattern',
        b: 'A language pattern',
        c: 'A pattern that interprets sentences in a language',
        d: 'A pattern interpreting sentences in a language',
        mmr: 175,
        tags: ["design-patterns", "interpreter", "architecture"]
    },
    {
        question: 'What is the purpose of API throttling?',
        a: 'To slow down servers',
        b: 'To control request rate',
        c: 'To limit request rate to prevent abuse',
        d: 'To limit the request rate to prevent abuse',
        mmr: 165,
        tags: ["api", "throttling", "performance"]
    },
    {
        question: 'What is the difference between integration tests and unit tests?',
        a: 'Integration is faster',
        b: 'Unit tests are deprecated',
        c: 'Unit tests test individual components, integration tests test component interactions',
        d: 'Unit tests test individual components, integration tests test interactions',
        mmr: 160,
        tags: ["testing", "unit-tests", "integration-tests"]
    },
    {
        question: 'What is the Flyweight pattern?',
        a: 'A lightweight coding pattern',
        b: 'A memory optimization pattern',
        c: 'A pattern that shares common data to reduce memory usage',
        d: 'A pattern sharing common data to reduce memory usage',
        mmr: 175,
        tags: ["design-patterns", "flyweight", "optimization"]
    },
    {
        question: 'What is the purpose of database indexes in WHERE clauses?',
        a: 'To format output',
        b: 'To optimize queries',
        c: 'To speed up query filtering and searching',
        d: 'To speed up filtering and searching queries',
        mmr: 160,
        tags: ["database", "indexing", "optimization"]
    },
    {
        question: 'What is the difference between microservices and monolithic architecture?',
        a: 'Microservices are older',
        b: 'Monolithic is faster',
        c: 'Microservices split app into independent services, monolithic is single codebase',
        d: 'Microservices split apps into independent services, monolithic is one codebase',
        mmr: 170,
        tags: ["architecture", "microservices", "monolithic"]
    },
    {
        question: 'What is the Bridge pattern?',
        a: 'A networking pattern',
        b: 'A decoupling pattern',
        c: 'A pattern that decouples abstraction from implementation',
        d: 'A pattern decoupling abstraction from implementation',
        mmr: 175,
        tags: ["design-patterns", "bridge", "architecture"]
    },
    {
        question: 'What is the purpose of database connection strings?',
        a: 'To create strings',
        b: 'To configure connections',
        c: 'To specify parameters needed to connect to a database',
        d: 'To specify the parameters needed to connect to a database',
        mmr: 150,
        tags: ["database", "configuration", "connections"]
    },
    {
        question: 'What is eventual consistency vs strong consistency?',
        a: 'Eventual is faster',
        b: 'Strong is deprecated',
        c: 'Strong guarantees immediate consistency, eventual allows temporary inconsistency',
        d: 'Strong ensures immediate consistency, eventual allows temporary inconsistency',
        mmr: 180,
        tags: ["distributed-systems", "consistency", "cap-theorem"]
    },
    {
        question: 'What is the Composite pattern?',
        a: 'A material pattern',
        b: 'A tree structure pattern',
        c: 'A pattern that treats individual objects and compositions uniformly',
        d: 'A pattern treating individual objects and compositions uniformly',
        mmr: 170,
        tags: ["design-patterns", "composite", "architecture"]
    },
    {
        question: 'What is the purpose of database prepared statements?',
        a: 'To prepare backups',
        b: 'To parameterize queries',
        c: 'To prevent SQL injection and improve performance',
        d: 'To prevent SQL injection and optimize performance',
        mmr: 165,
        tags: ["database", "security", "sql-injection"]
    },
    {
        question: 'What is the difference between shallow routing and deep linking?',
        a: 'Shallow is faster',
        b: 'Deep is newer',
        c: 'Shallow updates URL without full page load, deep linking goes to specific content',
        d: 'Shallow updates URL without full reload, deep linking goes to specific content',
        mmr: 165,
        tags: ["routing", "web-development", "navigation"]
    },
    {
        question: 'What is the Builder pattern?',
        a: 'A construction pattern',
        b: 'An object creation pattern',
        c: 'A pattern that constructs complex objects step by step',
        d: 'A pattern constructing complex objects step by step',
        mmr: 165,
        tags: ["design-patterns", "builder", "architecture"]
    },
    {
        question: 'What is the purpose of ETL processes?',
        a: 'To transfer files',
        b: 'To process data',
        c: 'To Extract, Transform, and Load data between systems',
        d: 'To extract, transform, and load data between systems',
        mmr: 175,
        tags: ["data-engineering", "etl", "pipelines"]
    },
    {
        question: 'What is the difference between server-side and client-side rendering?',
        a: 'Server-side is newer',
        b: 'Client-side is faster',
        c: 'Server-side renders on server, client-side renders in browser',
        d: 'Server-side renders on the server, client-side renders in browser',
        mmr: 165,
        tags: ["rendering", "ssr", "csr"]
    },
    {
        question: 'What is the Prototype pattern?',
        a: 'A testing pattern',
        b: 'A cloning pattern',
        c: 'A pattern that creates objects by cloning prototypes',
        d: 'A pattern creating objects by cloning prototypes',
        mmr: 165,
        tags: ["design-patterns", "prototype", "architecture"]
    },
    {
        question: 'What is the purpose of database ACID properties?',
        a: 'To test databases',
        b: 'To ensure transaction reliability',
        c: 'To ensure reliable transaction processing',
        d: 'To guarantee reliable transaction processing',
        mmr: 170,
        tags: ["database", "acid", "transactions"]
    },
    {
        question: 'What is the difference between imperative and declarative programming?',
        a: 'Imperative is newer',
        b: 'Declarative is faster',
        c: 'Imperative describes how, declarative describes what',
        d: 'Imperative specifies how, declarative specifies what',
        mmr: 165,
        tags: ["programming-paradigms", "fundamentals", "concepts"]
    },
    {
        question: 'What is the Facade pattern?',
        a: 'A UI pattern',
        b: 'A simplification pattern',
        c: 'A pattern that provides simplified interface to complex subsystem',
        d: 'A pattern providing simplified interface to complex subsystem',
        mmr: 165,
        tags: ["design-patterns", "facade", "architecture"]
    },
    {
        question: 'What is the purpose of database materialized views?',
        a: 'To view materials',
        b: 'To cache query results',
        c: 'To store query results physically for faster access',
        d: 'To store query results for faster access',
        mmr: 175,
        tags: ["database", "materialized-views", "performance"]
    },
    {
        question: 'What is the difference between pessimistic and optimistic UI updates?',
        a: 'Pessimistic is faster',
        b: 'Optimistic is deprecated',
        c: 'Pessimistic waits for server, optimistic updates immediately',
        d: 'Pessimistic waits for the server, optimistic updates immediately',
        mmr: 170,
        tags: ["ui", "ux", "state-management"]
    },
    {
        question: 'What is the Abstract Factory pattern?',
        a: 'A theoretical pattern',
        b: 'A factory pattern variation',
        c: 'A pattern that creates families of related objects',
        d: 'A pattern creating families of related objects',
        mmr: 175,
        tags: ["design-patterns", "abstract-factory", "architecture"]
    },
    {
        question: 'What is the purpose of database denormalization?',
        a: 'To corrupt data',
        b: 'To optimize reads',
        c: 'To improve read performance by adding redundancy',
        d: 'To improve read performance by introducing redundancy',
        mmr: 170,
        tags: ["database", "denormalization", "optimization"]
    },
    {
        question: 'What is the difference between containers and VMs in terms of isolation?',
        a: 'Containers are more isolated',
        b: 'VMs are lightweight',
        c: 'VMs provide stronger isolation with separate OS instances',
        d: 'VMs provide better isolation with separate OS instances',
        mmr: 175,
        tags: ["containers", "virtualization", "security"]
    },
    {
        question: 'What is the Iterator pattern?',
        a: 'A loop pattern',
        b: 'A collection pattern',
        c: 'A pattern that provides sequential access to elements without exposing structure',
        d: 'A pattern providing sequential access to elements without exposing structure',
        mmr: 165,
        tags: ["design-patterns", "iterator", "architecture"]
    },
    {
        question: 'What is the purpose of database connection timeouts?',
        a: 'To save time',
        b: 'To manage connections',
        c: 'To prevent hanging connections and free resources',
        d: 'To prevent hanging connections and release resources',
        mmr: 160,
        tags: ["database", "configuration", "resource-management"]
    },
    {
        question: 'What is the difference between saga pattern and two-phase commit?',
        a: 'Saga is older',
        b: '2PC is deprecated',
        c: 'Saga uses compensating transactions, 2PC uses locking',
        d: 'Saga uses compensating transactions, 2PC locks resources',
        mmr: 185,
        tags: ["distributed-systems", "transactions", "patterns"]
    },
    {
        question: 'What is dependency inversion principle?',
        a: 'Reversing dependencies',
        b: 'Abstracting dependencies',
        c: 'High-level modules should not depend on low-level modules',
        d: 'High-level modules should not depend on low-level implementations',
        mmr: 175,
        tags: ["solid", "design-principles", "architecture"]
    },
    {
        question: 'What is the purpose of health checks in microservices?',
        a: 'To check code health',
        b: 'To monitor service status',
        c: 'To verify service availability and readiness',
        d: 'To verify service availability and health',
        mmr: 170,
        tags: ["microservices", "health-checks", "monitoring"]
    },
    {
        question: 'What is the difference between horizontal pod autoscaling and vertical scaling?',
        a: 'HPA is older',
        b: 'Vertical is automatic',
        c: 'HPA adds more pods, vertical increases pod resources',
        d: 'HPA adds pods, vertical increases pod resources',
        mmr: 175,
        tags: ["kubernetes", "scaling", "infrastructure"]
    },
    {
        question: 'What is the null object pattern?',
        a: 'A pattern for null values',
        b: 'A default value pattern',
        c: 'A pattern that uses object with neutral behavior instead of null',
        d: 'A pattern using object with neutral behavior instead of null',
        mmr: 170,
        tags: ["design-patterns", "null-object", "architecture"]
    },
    {
        question: 'What is the purpose of database query optimization?',
        a: 'To write better SQL',
        b: 'To enhance performance',
        c: 'To improve query execution time and resource usage',
        d: 'To reduce query execution time and resource usage',
        mmr: 165,
        tags: ["database", "optimization", "performance"]
    },
    {
        question: 'What is the difference between synchronous and asynchronous APIs?',
        a: 'Synchronous is faster',
        b: 'Asynchronous is older',
        c: 'Synchronous blocks waiting for response, asynchronous continues execution',
        d: 'Synchronous waits for response, asynchronous continues execution',
        mmr: 160,
        tags: ["api", "async", "programming"]
    },
    {
        question: 'What is the object pool pattern?',
        a: 'A database pattern',
        b: 'A resource management pattern',
        c: 'A pattern that reuses objects to avoid expensive creation',
        d: 'A pattern reusing objects to avoid expensive creation',
        mmr: 170,
        tags: ["design-patterns", "object-pool", "performance"]
    },
    {
        question: 'What is the purpose of API gateways?',
        a: 'To create APIs',
        b: 'To route requests',
        c: 'To provide single entry point and manage cross-cutting concerns',
        d: 'To provide a single entry point and manage cross-cutting concerns',
        mmr: 175,
        tags: ["api-gateway", "microservices", "architecture"]
    },
    {
        question: 'What is the difference between hot and cold observables?',
        a: 'Hot is faster',
        b: 'Cold is deprecated',
        c: 'Hot shares execution, cold creates new execution per subscriber',
        d: 'Hot shares execution, cold creates separate execution per subscriber',
        mmr: 180,
        tags: ["reactive-programming", "observables", "rxjs"]
    },
    {
        question: 'What is the specification pattern?',
        a: 'A documentation pattern',
        b: 'A business rules pattern',
        c: 'A pattern that encapsulates business rules into reusable objects',
        d: 'A pattern encapsulating business rules into reusable objects',
        mmr: 175,
        tags: ["design-patterns", "specification", "business-logic"]
    },
    {
        question: 'What is the purpose of database write-ahead logging?',
        a: 'To write logs',
        b: 'To ensure data durability',
        c: 'To ensure durability by logging changes before applying them',
        d: 'To ensure durability by logging changes before they are applied',
        mmr: 180,
        tags: ["database", "wal", "durability"]
    },
    {
        question: 'What is the difference between REST and RPC?',
        a: 'REST is older',
        b: 'RPC is stateless',
        c: 'REST is resource-oriented, RPC is action-oriented',
        d: 'REST is resource-based, RPC is action-oriented',
        mmr: 170,
        tags: ["api", "rest", "rpc"]
    },
    {
        question: 'What is the lazy initialization pattern?',
        a: 'A performance problem',
        b: 'A deferred creation pattern',
        c: 'A pattern that delays object creation until first use',
        d: 'A pattern delaying object creation until first use',
        mmr: 165,
        tags: ["design-patterns", "lazy-initialization", "performance"]
    },
    {
        question: 'What is the purpose of database read replicas?',
        a: 'To backup data',
        b: 'To distribute reads',
        c: 'To scale read operations and improve availability',
        d: 'To scale read operations and enhance availability',
        mmr: 170,
        tags: ["database", "replication", "scalability"]
    },
    {
        question: 'What is the difference between mutable and immutable data structures?',
        a: 'Mutable is faster',
        b: 'Immutable is deprecated',
        c: 'Mutable can be changed, immutable cannot be modified',
        d: 'Mutable can be modified, immutable cannot be modified',
        mmr: 160,
        tags: ["data-structures", "immutability", "programming"]
    },
    {
        question: 'What is the money pattern?',
        a: 'A payment pattern',
        b: 'A value object pattern',
        c: 'A pattern for handling monetary values with currency',
        d: 'A pattern handling monetary values with currency',
        mmr: 170,
        tags: ["design-patterns", "domain-driven-design", "money"]
    },
    {
        question: 'What is the purpose of database query caching?',
        a: 'To store queries',
        b: 'To optimize performance',
        c: 'To cache query results for faster repeated access',
        d: 'To store query results for faster repeated access',
        mmr: 165,
        tags: ["database", "caching", "performance"]
    },
    {
        question: 'What is the difference between optimistic and pessimistic concurrency control?',
        a: 'Optimistic is faster',
        b: 'Pessimistic is newer',
        c: 'Optimistic checks conflicts at commit, pessimistic prevents conflicts upfront',
        d: 'Optimistic checks conflicts at commit, pessimistic prevents conflicts early',
        mmr: 180,
        tags: ["database", "concurrency", "locking"]
    },
    {
        question: 'What is the special case pattern?',
        a: 'An edge case handler',
        b: 'A polymorphic pattern',
        c: 'A pattern that handles special cases with polymorphism instead of conditionals',
        d: 'A pattern handling special cases with polymorphism instead of conditionals',
        mmr: 170,
        tags: ["design-patterns", "special-case", "architecture"]
    },
    {
        question: 'What is the purpose of database partitioning?',
        a: 'To separate tables',
        b: 'To improve scalability',
        c: 'To divide large tables for better performance and manageability',
        d: 'To split large tables for better performance and manageability',
        mmr: 175,
        tags: ["database", "partitioning", "scalability"]
    },
    {
        question: 'What is the difference between service discovery and load balancing?',
        a: 'Discovery is newer',
        b: 'Load balancing is deprecated',
        c: 'Discovery finds services, load balancing distributes traffic',
        d: 'Discovery locates services, load balancing distributes traffic',
        mmr: 175,
        tags: ["microservices", "service-discovery", "load-balancing"]
    },
    {
        question: 'What is the event sourcing pattern?',
        a: 'A logging pattern',
        b: 'A state management pattern',
        c: 'A pattern that stores state changes as sequence of events',
        d: 'A pattern storing state changes as sequence of events',
        mmr: 185,
        tags: ["design-patterns", "event-sourcing", "architecture"]
    },
    {
        question: 'What is the purpose of database vacuum operations?',
        a: 'To clean tables',
        b: 'To optimize storage',
        c: 'To reclaim space and update statistics',
        d: 'To recover space and update statistics',
        mmr: 170,
        tags: ["database", "maintenance", "postgresql"]
    },
    {
        question: 'What is the difference between polling and webhooks?',
        a: 'Polling is real-time',
        b: 'Webhooks are slower',
        c: 'Polling requests updates periodically, webhooks push updates when they occur',
        d: 'Polling checks updates periodically, webhooks push updates when they occur',
        mmr: 165,
        tags: ["api", "polling", "webhooks"]
    },
    {
        question: 'What is the strangler fig pattern?',
        a: 'A tree pattern',
        b: 'A migration pattern',
        c: 'A pattern for gradually replacing legacy systems',
        d: 'A pattern gradually replacing legacy systems',
        mmr: 180,
        tags: ["design-patterns", "legacy-modernization", "migration"]
    },
    {
        question: 'What is the purpose of database table locking?',
        a: 'To secure data',
        b: 'To control access',
        c: 'To prevent concurrent modifications and ensure consistency',
        d: 'To prevent simultaneous modifications and ensure consistency',
        mmr: 165,
        tags: ["database", "locking", "concurrency"]
    },
    {
        question: 'What is the difference between active-active and active-passive failover?',
        a: 'Active-active is older',
        b: 'Active-passive is faster',
        c: 'Active-active runs on multiple nodes, active-passive has standby nodes',
        d: 'Active-active uses multiple nodes, active-passive has standby nodes',
        mmr: 175,
        tags: ["high-availability", "failover", "architecture"]
    },
    {
        question: 'What is the CQRS pattern?',
        a: 'A query pattern',
        b: 'A command pattern',
        c: 'A pattern that separates read and write operations',
        d: 'A pattern separating read and write operations',
        mmr: 185,
        tags: ["design-patterns", "cqrs", "architecture"]
    },
    {
        question: 'What is the purpose of database isolation levels?',
        a: 'To isolate databases',
        b: 'To manage concurrency',
        c: 'To control how transaction changes are visible to other transactions',
        d: 'To control transaction visibility to other transactions',
        mmr: 180,
        tags: ["database", "isolation", "transactions"]
    },
    {
        question: 'What is the difference between forward proxy and reverse proxy?',
        a: 'Forward is faster',
        b: 'Reverse is older',
        c: 'Forward proxies for clients, reverse proxies for servers',
        d: 'Forward works for clients, reverse works for servers',
        mmr: 170,
        tags: ["networking", "proxy", "infrastructure"]
    },
    {
        question: 'What is the service locator pattern?',
        a: 'A GPS pattern',
        b: 'A registry pattern',
        c: 'A pattern that provides central registry for locating services',
        d: 'A pattern providing central registry for locating services',
        mmr: 170,
        tags: ["design-patterns", "service-locator", "architecture"]
    },
    {
        question: 'What is the purpose of database connection pooling parameters?',
        a: 'To count connections',
        b: 'To manage pool behavior',
        c: 'To configure pool size, timeouts, and connection lifecycle',
        d: 'To set pool size, timeouts, and connection lifecycle',
        mmr: 165,
        tags: ["database", "connection-pooling", "configuration"]
    },
    {
        question: 'What is the difference between thread pool and process pool?',
        a: 'Thread pool is newer',
        b: 'Process pool is faster',
        c: 'Thread pool uses threads, process pool uses separate processes',
        d: 'Thread pool uses threads, process pool uses independent processes',
        mmr: 175,
        tags: ["concurrency", "threading", "multiprocessing"]
    },
    {
        question: 'What is the unit of work pattern?',
        a: 'A measurement pattern',
        b: 'A transaction pattern',
        c: 'A pattern that maintains list of objects affected by transaction',
        d: 'A pattern maintaining list of objects affected by transaction',
        mmr: 175,
        tags: ["design-patterns", "unit-of-work", "transactions"]
    },
    {
        question: 'What is the purpose of database explain plans?',
        a: 'To explain queries',
        b: 'To analyze queries',
        c: 'To show how database executes queries for optimization',
        d: 'To show how queries are executed for optimization',
        mmr: 170,
        tags: ["database", "query-optimization", "explain-plan"]
    },
    {
        question: 'What is the difference between eventual consistency and causal consistency?',
        a: 'Eventual is stronger',
        b: 'Causal is deprecated',
        c: 'Causal preserves cause-effect relationships, eventual does not',
        d: 'Causal maintains cause-effect relationships, eventual does not',
        mmr: 185,
        tags: ["distributed-systems", "consistency", "cap-theorem"]
    },
    {
        question: 'What is the double dispatch pattern?',
        a: 'A messaging pattern',
        b: 'A polymorphism pattern',
        c: 'A pattern that uses two polymorphic dispatches',
        d: 'A pattern using two polymorphic dispatches',
        mmr: 180,
        tags: ["design-patterns", "double-dispatch", "polymorphism"]
    },
    {
        question: 'What is the purpose of database WAL archiving?',
        a: 'To save space',
        b: 'To enable recovery',
        c: 'To enable point-in-time recovery and replication',
        d: 'To enable point-in-time recovery and data replication',
        mmr: 180,
        tags: ["database", "backup", "wal"]
    },
    {
        question: 'What is the difference between stateful sets and deployments in Kubernetes?',
        a: 'StatefulSets are older',
        b: 'Deployments are stateful',
        c: 'StatefulSets maintain persistent identity, Deployments do not',
        d: 'StatefulSets preserve persistent identity, Deployments do not',
        mmr: 180,
        tags: ["kubernetes", "statefulsets", "deployments"]
    },
    {
        question: 'What is the identity map pattern?',
        a: 'A security pattern',
        b: 'A caching pattern',
        c: 'A pattern that ensures each object loaded from database only once',
        d: 'A pattern ensuring each object loaded from database only once',
        mmr: 175,
        tags: ["design-patterns", "identity-map", "orm"]
    },
    {
        question: 'What is the purpose of database checkpoints?',
        a: 'To save progress',
        b: 'To flush data',
        c: 'To write dirty pages to disk and mark recovery point',
        d: 'To write dirty pages to storage and mark recovery point',
        mmr: 175,
        tags: ["database", "checkpoints", "recovery"]
    },
    {
        question: 'What is the difference between fan-out and fan-in messaging patterns?',
        a: 'Fan-out is faster',
        b: 'Fan-in is deprecated',
        c: 'Fan-out broadcasts to multiple consumers, fan-in aggregates from multiple sources',
        d: 'Fan-out sends to multiple consumers, fan-in aggregates from multiple sources',
        mmr: 175,
        tags: ["messaging", "patterns", "architecture"]
    },
    {
        question: 'What is the data mapper pattern?',
        a: 'A visualization pattern',
        b: 'A persistence pattern',
        c: 'A pattern that moves data between objects and database',
        d: 'A pattern moving data between objects and database',
        mmr: 175,
        tags: ["design-patterns", "data-mapper", "orm"]
    },
    {
        question: 'What is the purpose of database row-level security?',
        a: 'To encrypt rows',
        b: 'To restrict row access',
        c: 'To control which rows users can access',
        d: 'To control row access for users',
        mmr: 175,
        tags: ["database", "security", "row-level-security"]
    },
    {
        question: 'What is the difference between blue-green and canary deployments?',
        a: 'Blue-green is newer',
        b: 'Canary is faster',
        c: 'Blue-green switches completely, canary gradually rolls out',
        d: 'Blue-green switches fully, canary gradually rolls out',
        mmr: 175,
        tags: ["devops", "deployment", "strategies"]
    },
    {
        question: 'What is the extension object pattern?',
        a: 'A plugin pattern',
        b: 'An extensibility pattern',
        c: 'A pattern that adds functionality without modifying original class',
        d: 'A pattern adding functionality without modifying original class',
        mmr: 175,
        tags: ["design-patterns", "extension-object", "architecture"]
    },
    {
        question: 'What is the purpose of database query hints?',
        a: 'To help developers',
        b: 'To guide optimizer',
        c: 'To influence query optimizer decisions',
        d: 'To direct query optimizer decisions',
        mmr: 175,
        tags: ["database", "query-optimization", "hints"]
    },
    {
        question: 'What is the difference between async/await and callbacks?',
        a: 'Async/await is slower',
        b: 'Callbacks are newer',
        c: 'Async/await provides cleaner syntax and better error handling',
        d: 'Async/await offers cleaner syntax and better error handling',
        mmr: 165,
        tags: ["javascript", "async", "promises"]
    },
    {
        question: 'What is the marker interface pattern?',
        a: 'A highlighting pattern',
        b: 'A metadata pattern',
        c: 'An interface with no methods used to mark classes',
        d: 'An interface without methods used to mark classes',
        mmr: 170,
        tags: ["design-patterns", "marker-interface", "java"]
    },
    {
        question: 'What is the purpose of database connection retry logic?',
        a: 'To test connections',
        b: 'To improve reliability',
        c: 'To handle transient failures and improve reliability',
        d: 'To manage transient failures and improve reliability',
        mmr: 165,
        tags: ["database", "resilience", "error-handling"]
    },
    {
        question: 'What is the difference between graceful shutdown and forced shutdown?',
        a: 'Graceful is faster',
        b: 'Forced is safer',
        c: 'Graceful completes pending work, forced terminates immediately',
        d: 'Graceful finishes pending work, forced terminates immediately',
        mmr: 170,
        tags: ["systems", "shutdown", "reliability"]
    },
    {
        question: 'What is the blackboard pattern?',
        a: 'A teaching pattern',
        b: 'A collaboration pattern',
        c: 'A pattern where multiple systems work on shared data structure',
        d: 'A pattern where multiple systems collaborate on shared data structure',
        mmr: 180,
        tags: ["design-patterns", "blackboard", "architecture"]
    },
    {
        question: 'What is the purpose of database statement timeout?',
        a: 'To save time',
        b: 'To prevent blocking',
        c: 'To prevent long-running queries from blocking resources',
        d: 'To stop long-running queries from blocking resources',
        mmr: 165,
        tags: ["database", "configuration", "resource-management"]
    },
    {
        question: 'What is the difference between application-level and database-level caching?',
        a: 'Application is faster',
        b: 'Database is newer',
        c: 'Application caching is in app memory, database caching is in DBMS',
        d: 'Application caching uses app memory, database caching uses DBMS',
        mmr: 170,
        tags: ["caching", "architecture", "performance"]
    },
    {
        question: 'What is the thread-specific storage pattern?',
        a: 'A memory pattern',
        b: 'A thread isolation pattern',
        c: 'A pattern that provides separate storage for each thread',
        d: 'A pattern providing separate storage for each thread',
        mmr: 175,
        tags: ["design-patterns", "threading", "concurrency"]
    },
    {
        question: 'What is the purpose of database autovacuum?',
        a: 'To delete data automatically',
        b: 'To maintain database health',
        c: 'To automatically reclaim storage and update statistics',
        d: 'To reclaim storage automatically and update statistics',
        mmr: 170,
        tags: ["database", "maintenance", "postgresql"]
    },
    {
        question: 'What is the difference between N+1 query problem and batch loading?',
        a: 'N+1 is optimized',
        b: 'Batch is deprecated',
        c: 'N+1 causes multiple queries, batch loading fetches data efficiently',
        d: 'N+1 issues multiple queries, batch loading fetches data efficiently',
        mmr: 175,
        tags: ["database", "optimization", "n+1-problem"]
    },
    {
        question: 'What is the pipes and filters pattern?',
        a: 'A plumbing pattern',
        b: 'A data processing pattern',
        c: 'A pattern that processes data through series of processing steps',
        d: 'A pattern processing data through series of processing steps',
        mmr: 175,
        tags: ["design-patterns", "pipes-filters", "architecture"]
    },
    {
        question: 'What is the purpose of database write concern?',
        a: 'To worry about writes',
        b: 'To configure write durability',
        c: 'To specify acknowledgment level for write operations',
        d: 'To set acknowledgment level for write operations',
        mmr: 175,
        tags: ["database", "mongodb", "consistency"]
    },
    {
        question: 'What is the difference between optimistic concurrency and version stamps?',
        a: 'Optimistic is newer',
        b: 'Version stamps are deprecated',
        c: 'Version stamps are a technique to implement optimistic concurrency',
        d: 'Version stamps implement optimistic concurrency',
        mmr: 180,
        tags: ["database", "concurrency", "versioning"]
    },
    {
        question: 'What is the balking pattern?',
        a: 'An error pattern',
        b: 'A guard pattern',
        c: 'A pattern that prevents operation if object is in inappropriate state',
        d: 'A pattern preventing operation if object is in inappropriate state',
        mmr: 175,
        tags: ["design-patterns", "balking", "concurrency"]
    },
    {
        question: 'What is the purpose of database read concern?',
        a: 'To worry about reads',
        b: 'To configure read consistency',
        c: 'To specify consistency level for read operations',
        d: 'To set consistency level for read operations',
        mmr: 175,
        tags: ["database", "mongodb", "consistency"]
    },
    {
        question: 'What is the difference between pessimistic offline lock and optimistic offline lock?',
        a: 'Pessimistic is newer',
        b: 'Optimistic is faster',
        c: 'Pessimistic locks immediately, optimistic checks at save',
        d: 'Pessimistic locks upfront, optimistic checks at save',
        mmr: 185,
        tags: ["design-patterns", "locking", "distributed-systems"]
    },
    {
        question: 'What is the scheduler pattern?',
        a: 'A calendar pattern',
        b: 'An execution control pattern',
        c: 'A pattern that controls when operations execute',
        d: 'A pattern controlling when operations execute',
        mmr: 170,
        tags: ["design-patterns", "scheduler", "concurrency"]
    },
    {
        question: 'What is the purpose of database coarse-grained locks?',
        a: 'To lock roughly',
        b: 'To simplify locking',
        c: 'To lock larger portions of data for simplicity',
        d: 'To lock larger data portions for simplicity',
        mmr: 175,
        tags: ["database", "locking", "concurrency"]
    },
    {
        question: 'What is the difference between implicit and explicit locking?',
        a: 'Implicit is manual',
        b: 'Explicit is automatic',
        c: 'Implicit is automatic by system, explicit is manual by developer',
        d: 'Implicit is system-managed, explicit is developer-managed',
        mmr: 170,
        tags: ["database", "locking", "transactions"]
    }
];

export default midLevelDevQuestions;
