"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midLevelDevQuestions = [
    {
        question: 'What is the main difference between SQL and NoSQL databases?',
        a: 'SQL is faster than NoSQL',
        b: 'NoSQL is newer than SQL',
        c: 'SQL uses structured schemas while NoSQL is schema-flexible',
        d: 'NoSQL cannot handle large datasets',
        mmr: 150,
        tags: ["database", "architecture", "comparison"]
    },
    {
        question: 'What is the purpose of dependency injection?',
        a: 'To speed up code execution',
        b: 'To minify JavaScript files',
        c: 'To decouple components and improve testability',
        d: 'To inject SQL queries into databases',
        mmr: 160,
        tags: ["design-patterns", "dependency-injection", "architecture"]
    },
    {
        question: 'What does the SOLID principle "S" stand for?',
        a: 'System Design',
        b: 'Secure Operations',
        c: 'Single Responsibility Principle',
        d: 'Standard Object Logic',
        mmr: 155,
        tags: ["solid", "design-principles", "architecture"]
    },
    {
        question: 'What is the difference between authentication and authorization?',
        a: 'They are the same thing',
        b: 'Authorization happens before authentication',
        c: 'Authentication verifies identity, authorization verifies permissions',
        d: 'Authentication is for APIs only',
        mmr: 145,
        tags: ["security", "auth", "fundamentals"]
    },
    {
        question: 'What is a closure in JavaScript?',
        a: 'A way to close browser windows',
        b: 'A method to end functions',
        c: 'A function that has access to its outer scope even after the outer function returns',
        d: 'A CSS property',
        mmr: 165,
        tags: ["javascript", "closures", "scope"]
    },
    {
        question: 'What is the purpose of Docker containers?',
        a: 'To store database records',
        b: 'To create web pages',
        c: 'To package applications with their dependencies for consistent deployment',
        d: 'To compile code faster',
        mmr: 170,
        tags: ["docker", "containers", "devops"]
    },
    {
        question: 'What is the CAP theorem in distributed systems?',
        a: 'Code, API, Protocol',
        b: 'Create, Alter, Purge',
        c: 'Consistency, Availability, Partition tolerance',
        d: 'Cache, Archive, Process',
        mmr: 180,
        tags: ["distributed-systems", "cap-theorem", "architecture"]
    },
    {
        question: 'What is the difference between PUT and PATCH HTTP methods?',
        a: 'They are identical',
        b: 'PATCH is faster than PUT',
        c: 'PUT replaces entire resource, PATCH partially updates it',
        d: 'PUT is for creating, PATCH is for deleting',
        mmr: 150,
        tags: ["http", "rest", "api"]
    },
    {
        question: 'What is memoization in programming?',
        a: 'Writing code documentation',
        b: 'Remembering passwords',
        c: 'Caching function results to avoid repeated calculations',
        d: 'A type of memory allocation',
        mmr: 165,
        tags: ["optimization", "caching", "algorithms"]
    },
    {
        question: 'What is the purpose of a load balancer?',
        a: 'To compress files',
        b: 'To encrypt data',
        c: 'To distribute network traffic across multiple servers',
        d: 'To backup databases',
        mmr: 160,
        tags: ["networking", "load-balancing", "scalability"]
    },
    {
        question: 'What is the difference between Promise.all() and Promise.race()?',
        a: 'They do the same thing',
        b: 'Promise.race() is deprecated',
        c: 'Promise.all() waits for all promises, Promise.race() resolves when the first promise settles',
        d: 'Promise.all() is synchronous',
        mmr: 170,
        tags: ["javascript", "promises", "async"]
    },
    {
        question: 'What is the purpose of indexing in databases?',
        a: 'To count records',
        b: 'To delete old data',
        c: 'To improve query performance by creating data structures for faster lookups',
        d: 'To compress data',
        mmr: 155,
        tags: ["database", "indexing", "performance"]
    },
    {
        question: 'What is the Observer pattern?',
        a: 'A debugging technique',
        b: 'A type of loop',
        c: 'A pattern where objects subscribe to and receive notifications from a subject',
        d: 'A way to observe network traffic',
        mmr: 165,
        tags: ["design-patterns", "observer", "architecture"]
    },
    {
        question: 'What is the difference between cookies and localStorage?',
        a: 'Cookies are faster',
        b: 'localStorage is older technology',
        c: 'Cookies are sent with HTTP requests, localStorage is client-side only',
        d: 'They are identical',
        mmr: 150,
        tags: ["browser", "storage", "web-development"]
    },
    {
        question: 'What is a race condition?',
        a: 'When code runs too fast',
        b: 'A performance optimization technique',
        c: 'When multiple processes access shared resources concurrently causing unpredictable results',
        d: 'A type of loop iteration',
        mmr: 175,
        tags: ["concurrency", "threading", "bugs"]
    },
    {
        question: 'What is the purpose of middleware in web frameworks?',
        a: 'To store data',
        b: 'To compile code',
        c: 'To process requests before they reach route handlers',
        d: 'To create HTML pages',
        mmr: 160,
        tags: ["web-frameworks", "middleware", "architecture"]
    },
    {
        question: 'What is the difference between abstract classes and interfaces?',
        a: 'Abstract classes are faster',
        b: 'Interfaces are deprecated',
        c: 'Abstract classes can have implementation, interfaces define contracts only',
        d: 'They are the same thing',
        mmr: 170,
        tags: ["oop", "abstraction", "interfaces"]
    },
    {
        question: 'What is a deadlock in concurrent programming?',
        a: 'When a program crashes',
        b: 'When code runs slowly',
        c: 'When two or more processes wait indefinitely for each other to release resources',
        d: 'When a database locks up',
        mmr: 180,
        tags: ["concurrency", "deadlock", "threading"]
    },
    {
        question: 'What is the purpose of connection pooling?',
        a: 'To pool user connections',
        b: 'To create multiple databases',
        c: 'To reuse database connections for better performance',
        d: 'To encrypt connections',
        mmr: 165,
        tags: ["database", "connection-pooling", "performance"]
    },
    {
        question: 'What is the difference between horizontal and vertical scaling?',
        a: 'Horizontal is cheaper',
        b: 'Vertical is newer',
        c: 'Horizontal adds more machines, vertical increases resources of existing machines',
        d: 'They mean the same thing',
        mmr: 160,
        tags: ["scalability", "architecture", "infrastructure"]
    },
    {
        question: 'What is the purpose of debouncing in JavaScript?',
        a: 'To fix bugs',
        b: 'To validate input',
        c: 'To limit the rate at which a function is called',
        d: 'To remove bounce animations',
        mmr: 170,
        tags: ["javascript", "debouncing", "performance"]
    },
    {
        question: 'What is a service mesh in microservices architecture?',
        a: 'A type of database',
        b: 'A frontend framework',
        c: 'An infrastructure layer that handles service-to-service communication',
        d: 'A testing tool',
        mmr: 185,
        tags: ["microservices", "service-mesh", "architecture"]
    },
    {
        question: 'What is the difference between optimistic and pessimistic locking?',
        a: 'Optimistic is faster',
        b: 'Pessimistic is deprecated',
        c: 'Optimistic assumes conflicts are rare, pessimistic locks resources immediately',
        d: 'They are the same',
        mmr: 175,
        tags: ["database", "locking", "concurrency"]
    },
    {
        question: 'What is the purpose of a reverse proxy?',
        a: 'To reverse code',
        b: 'To debug applications',
        c: 'To sit in front of web servers and forward client requests',
        d: 'To reverse database transactions',
        mmr: 165,
        tags: ["networking", "proxy", "infrastructure"]
    },
    {
        question: 'What is the Singleton pattern?',
        a: 'A pattern for single files',
        b: 'A type of database',
        c: 'A pattern that restricts instantiation of a class to one instance',
        d: 'A CSS framework',
        mmr: 160,
        tags: ["design-patterns", "singleton", "architecture"]
    },
    {
        question: 'What is eventual consistency in distributed systems?',
        a: 'Data is always consistent',
        b: 'Data is never consistent',
        c: 'Data becomes consistent over time if no new updates are made',
        d: 'Data consistency is not guaranteed',
        mmr: 180,
        tags: ["distributed-systems", "consistency", "architecture"]
    },
    {
        question: 'What is the purpose of a Content Delivery Network (CDN)?',
        a: 'To store databases',
        b: 'To write content',
        c: 'To distribute content across geographically dispersed servers for faster delivery',
        d: 'To create content',
        mmr: 155,
        tags: ["cdn", "networking", "performance"]
    },
    {
        question: 'What is the difference between stateful and stateless applications?',
        a: 'Stateful is faster',
        b: 'Stateless is older',
        c: 'Stateful maintains session data, stateless does not retain client state between requests',
        d: 'They are identical',
        mmr: 165,
        tags: ["architecture", "state-management", "web-development"]
    },
    {
        question: 'What is the Factory pattern?',
        a: 'A pattern for manufacturing',
        b: 'A database pattern',
        c: 'A pattern that provides an interface for creating objects without specifying exact classes',
        d: 'A testing pattern',
        mmr: 165,
        tags: ["design-patterns", "factory", "architecture"]
    },
    {
        question: 'What is the purpose of message queues?',
        a: 'To queue database queries',
        b: 'To store messages permanently',
        c: 'To enable asynchronous communication between services',
        d: 'To send emails',
        mmr: 175,
        tags: ["message-queues", "async", "architecture"]
    },
    {
        question: 'What is the difference between authentication tokens and session cookies?',
        a: 'Tokens are slower',
        b: 'Cookies are more secure',
        c: 'Tokens are stateless and can be used across domains, cookies are stateful',
        d: 'They do the same thing',
        mmr: 170,
        tags: ["security", "auth", "web-development"]
    },
    {
        question: 'What is the Strategy pattern?',
        a: 'A planning methodology',
        b: 'A deployment strategy',
        c: 'A pattern that defines a family of algorithms and makes them interchangeable',
        d: 'A testing strategy',
        mmr: 170,
        tags: ["design-patterns", "strategy", "architecture"]
    },
    {
        question: 'What is the purpose of database normalization?',
        a: 'To make data normal',
        b: 'To speed up queries',
        c: 'To organize data to reduce redundancy and improve integrity',
        d: 'To encrypt data',
        mmr: 160,
        tags: ["database", "normalization", "design"]
    },
    {
        question: 'What is a webhook?',
        a: 'A fishing tool',
        b: 'A type of loop',
        c: 'An HTTP callback that sends real-time data to other applications',
        d: 'A database hook',
        mmr: 155,
        tags: ["webhooks", "api", "integration"]
    },
    {
        question: 'What is the difference between shallow copy and deep copy?',
        a: 'Shallow is faster',
        b: 'Deep is deprecated',
        c: 'Shallow copies references, deep copies create independent copies of nested objects',
        d: 'They are identical',
        mmr: 165,
        tags: ["programming", "data-structures", "memory"]
    },
    {
        question: 'What is the purpose of database transactions?',
        a: 'To transfer money',
        b: 'To speed up queries',
        c: 'To group operations that must succeed or fail together atomically',
        d: 'To log database activity',
        mmr: 170,
        tags: ["database", "transactions", "acid"]
    },
    {
        question: 'What is the Adapter pattern?',
        a: 'A hardware adapter',
        b: 'A network adapter',
        c: 'A pattern that allows incompatible interfaces to work together',
        d: 'A power adapter',
        mmr: 165,
        tags: ["design-patterns", "adapter", "architecture"]
    },
    {
        question: 'What is the purpose of circuit breakers in microservices?',
        a: 'To break code',
        b: 'To test circuits',
        c: 'To prevent cascading failures by stopping calls to failing services',
        d: 'To break connections',
        mmr: 185,
        tags: ["microservices", "circuit-breaker", "resilience"]
    },
    {
        question: 'What is the difference between encryption and hashing?',
        a: 'Encryption is faster',
        b: 'Hashing is newer',
        c: 'Encryption is reversible, hashing is one-way',
        d: 'They do the same thing',
        mmr: 160,
        tags: ["security", "cryptography", "fundamentals"]
    },
    {
        question: 'What is the Decorator pattern?',
        a: 'A pattern for UI design',
        b: 'A CSS pattern',
        c: 'A pattern that adds behavior to objects dynamically without altering their structure',
        d: 'A pattern for decorating functions',
        mmr: 170,
        tags: ["design-patterns", "decorator", "architecture"]
    },
    {
        question: 'What is the purpose of caching strategies like LRU?',
        a: 'To cache everything',
        b: 'To clear cache',
        c: 'To determine which items to evict when cache is full',
        d: 'To encrypt cached data',
        mmr: 175,
        tags: ["caching", "algorithms", "performance"]
    },
    {
        question: 'What is the difference between synchronous and asynchronous replication?',
        a: 'Synchronous is faster',
        b: 'Asynchronous is older',
        c: 'Synchronous waits for replication to complete, asynchronous does not',
        d: 'They are the same',
        mmr: 175,
        tags: ["database", "replication", "distributed-systems"]
    },
    {
        question: 'What is the Command pattern?',
        a: 'A pattern for terminal commands',
        b: 'A pattern for Git commands',
        c: 'A pattern that encapsulates requests as objects',
        d: 'A pattern for SQL commands',
        mmr: 170,
        tags: ["design-patterns", "command", "architecture"]
    },
    {
        question: 'What is the purpose of rate limiting?',
        a: 'To limit file sizes',
        b: 'To limit bandwidth',
        c: 'To control the number of requests a client can make in a time period',
        d: 'To limit response times',
        mmr: 165,
        tags: ["api", "rate-limiting", "security"]
    },
    {
        question: 'What is the difference between mocking and stubbing in testing?',
        a: 'Mocking is newer',
        b: 'Stubbing is deprecated',
        c: 'Mocks verify interactions, stubs provide canned responses',
        d: 'They are identical',
        mmr: 170,
        tags: ["testing", "mocking", "unit-tests"]
    },
    {
        question: 'What is the Repository pattern?',
        a: 'A Git pattern',
        b: 'A storage pattern',
        c: 'A pattern that mediates between domain and data mapping layers',
        d: 'A backup pattern',
        mmr: 165,
        tags: ["design-patterns", "repository", "architecture"]
    },
    {
        question: 'What is the purpose of Blue-Green deployment?',
        a: 'To change colors',
        b: 'To test environments',
        c: 'To minimize downtime by running two identical production environments',
        d: 'To deploy databases',
        mmr: 175,
        tags: ["devops", "deployment", "strategies"]
    },
    {
        question: 'What is the difference between REST and GraphQL?',
        a: 'REST is newer',
        b: 'GraphQL is faster',
        c: 'REST uses fixed endpoints, GraphQL allows clients to request specific data',
        d: 'They are the same',
        mmr: 170,
        tags: ["api", "rest", "graphql"]
    },
    {
        question: 'What is the Proxy pattern?',
        a: 'A network proxy',
        b: 'A server pattern',
        c: 'A pattern that provides a surrogate or placeholder for another object',
        d: 'A security pattern',
        mmr: 165,
        tags: ["design-patterns", "proxy", "architecture"]
    },
    {
        question: 'What is the purpose of database sharding?',
        a: 'To delete data',
        b: 'To backup data',
        c: 'To horizontally partition data across multiple databases',
        d: 'To encrypt data',
        mmr: 180,
        tags: ["database", "sharding", "scalability"]
    },
    {
        question: 'What is idempotency in API design?',
        a: 'APIs that return the same data',
        b: 'APIs that are fast',
        c: 'Operations that produce the same result regardless of how many times they are called',
        d: 'APIs that require authentication',
        mmr: 175,
        tags: ["api", "idempotency", "design"]
    },
    {
        question: 'What is the Chain of Responsibility pattern?',
        a: 'A leadership pattern',
        b: 'A security pattern',
        c: 'A pattern where request is passed along a chain of handlers',
        d: 'A deployment pattern',
        mmr: 170,
        tags: ["design-patterns", "chain-of-responsibility", "architecture"]
    },
    {
        question: 'What is the purpose of database views?',
        a: 'To view database structure',
        b: 'To create backups',
        c: 'To create virtual tables based on queries',
        d: 'To visualize data',
        mmr: 160,
        tags: ["database", "views", "sql"]
    },
    {
        question: 'What is the difference between TCP and UDP?',
        a: 'TCP is faster',
        b: 'UDP is newer',
        c: 'TCP is connection-oriented and reliable, UDP is connectionless and faster',
        d: 'They are identical',
        mmr: 165,
        tags: ["networking", "protocols", "tcp-udp"]
    },
    {
        question: 'What is the Template Method pattern?',
        a: 'A pattern for templates',
        b: 'A frontend pattern',
        c: 'A pattern that defines algorithm skeleton in base class with steps implemented by subclasses',
        d: 'A documentation pattern',
        mmr: 170,
        tags: ["design-patterns", "template-method", "architecture"]
    },
    {
        question: 'What is the purpose of database stored procedures?',
        a: 'To store data',
        b: 'To backup procedures',
        c: 'To execute precompiled SQL code on the database server',
        d: 'To create tables',
        mmr: 165,
        tags: ["database", "stored-procedures", "sql"]
    },
    {
        question: 'What is the difference between composition and inheritance?',
        a: 'Composition is faster',
        b: 'Inheritance is newer',
        c: 'Composition builds objects by combining others, inheritance creates hierarchies',
        d: 'They are the same',
        mmr: 170,
        tags: ["oop", "composition", "inheritance"]
    },
    {
        question: 'What is the State pattern?',
        a: 'A pattern for state management',
        b: 'A frontend pattern',
        c: 'A pattern where object behavior changes when its internal state changes',
        d: 'A database pattern',
        mmr: 170,
        tags: ["design-patterns", "state", "architecture"]
    },
    {
        question: 'What is the purpose of API versioning?',
        a: 'To track API usage',
        b: 'To improve performance',
        c: 'To maintain backward compatibility while evolving APIs',
        d: 'To secure APIs',
        mmr: 160,
        tags: ["api", "versioning", "design"]
    },
    {
        question: 'What is the difference between white-box and black-box testing?',
        a: 'White-box is automated',
        b: 'Black-box is deprecated',
        c: 'White-box tests internal structure, black-box tests functionality without knowing internals',
        d: 'They are identical',
        mmr: 165,
        tags: ["testing", "qa", "methodologies"]
    },
    {
        question: 'What is the Visitor pattern?',
        a: 'A pattern for tracking visitors',
        b: 'A security pattern',
        c: 'A pattern that separates algorithms from objects they operate on',
        d: 'A analytics pattern',
        mmr: 175,
        tags: ["design-patterns", "visitor", "architecture"]
    },
    {
        question: 'What is the purpose of database triggers?',
        a: 'To start databases',
        b: 'To backup data',
        c: 'To automatically execute code in response to database events',
        d: 'To delete data',
        mmr: 165,
        tags: ["database", "triggers", "automation"]
    },
    {
        question: 'What is the difference between cookies, sessionStorage, and localStorage?',
        a: 'Cookies are fastest',
        b: 'localStorage is oldest',
        c: 'Cookies sent to server, sessionStorage per-tab, localStorage persistent',
        d: 'They are identical',
        mmr: 160,
        tags: ["browser", "storage", "web-development"]
    },
    {
        question: 'What is the Mediator pattern?',
        a: 'A conflict resolution pattern',
        b: 'A middleware pattern',
        c: 'A pattern that reduces coupling by centralizing complex communications',
        d: 'A networking pattern',
        mmr: 170,
        tags: ["design-patterns", "mediator", "architecture"]
    },
    {
        question: 'What is the purpose of containerization vs virtualization?',
        a: 'Containers are older',
        b: 'VMs are lightweight',
        c: 'Containers share OS kernel, VMs include full OS',
        d: 'They are the same',
        mmr: 175,
        tags: ["containers", "virtualization", "infrastructure"]
    },
    {
        question: 'What is CORS and why is it important?',
        a: 'A database protocol',
        b: 'A programming language',
        c: 'A security mechanism that allows or restricts cross-origin requests',
        d: 'A testing framework',
        mmr: 165,
        tags: ["security", "cors", "web-development"]
    },
    {
        question: 'What is the Memento pattern?',
        a: 'A memory management pattern',
        b: 'A caching pattern',
        c: 'A pattern that captures and restores object state',
        d: 'A reminder pattern',
        mmr: 170,
        tags: ["design-patterns", "memento", "architecture"]
    },
    {
        question: 'What is the purpose of database foreign keys?',
        a: 'To encrypt data',
        b: 'To speed up queries',
        c: 'To enforce referential integrity between tables',
        d: 'To create backups',
        mmr: 155,
        tags: ["database", "foreign-keys", "relationships"]
    },
    {
        question: 'What is the difference between OAuth and JWT?',
        a: 'OAuth is a token',
        b: 'JWT is a protocol',
        c: 'OAuth is an authorization framework, JWT is a token format',
        d: 'They are the same',
        mmr: 175,
        tags: ["security", "oauth", "jwt"]
    },
    {
        question: 'What is the Interpreter pattern?',
        a: 'A translation pattern',
        b: 'A compiler pattern',
        c: 'A pattern that interprets sentences in a language',
        d: 'A parsing pattern',
        mmr: 175,
        tags: ["design-patterns", "interpreter", "architecture"]
    },
    {
        question: 'What is the purpose of API throttling?',
        a: 'To slow down servers',
        b: 'To speed up responses',
        c: 'To limit request rate to prevent abuse',
        d: 'To monitor APIs',
        mmr: 165,
        tags: ["api", "throttling", "performance"]
    },
    {
        question: 'What is the difference between integration tests and unit tests?',
        a: 'Integration is faster',
        b: 'Unit tests are deprecated',
        c: 'Unit tests test individual components, integration tests test component interactions',
        d: 'They are identical',
        mmr: 160,
        tags: ["testing", "unit-tests", "integration-tests"]
    },
    {
        question: 'What is the Flyweight pattern?',
        a: 'A lightweight coding pattern',
        b: 'A performance pattern',
        c: 'A pattern that shares common data to reduce memory usage',
        d: 'A compression pattern',
        mmr: 175,
        tags: ["design-patterns", "flyweight", "optimization"]
    },
    {
        question: 'What is the purpose of database indexes in WHERE clauses?',
        a: 'To format output',
        b: 'To validate data',
        c: 'To speed up query filtering and searching',
        d: 'To sort results',
        mmr: 160,
        tags: ["database", "indexing", "optimization"]
    },
    {
        question: 'What is the difference between microservices and monolithic architecture?',
        a: 'Microservices are older',
        b: 'Monolithic is faster',
        c: 'Microservices split app into independent services, monolithic is single codebase',
        d: 'They are the same',
        mmr: 170,
        tags: ["architecture", "microservices", "monolithic"]
    },
    {
        question: 'What is the Bridge pattern?',
        a: 'A networking pattern',
        b: 'A connection pattern',
        c: 'A pattern that decouples abstraction from implementation',
        d: 'A deployment pattern',
        mmr: 175,
        tags: ["design-patterns", "bridge", "architecture"]
    },
    {
        question: 'What is the purpose of database connection strings?',
        a: 'To create strings',
        b: 'To display data',
        c: 'To specify parameters needed to connect to a database',
        d: 'To format output',
        mmr: 150,
        tags: ["database", "configuration", "connections"]
    },
    {
        question: 'What is eventual consistency vs strong consistency?',
        a: 'Eventual is faster',
        b: 'Strong is deprecated',
        c: 'Strong guarantees immediate consistency, eventual allows temporary inconsistency',
        d: 'They are identical',
        mmr: 180,
        tags: ["distributed-systems", "consistency", "cap-theorem"]
    },
    {
        question: 'What is the Composite pattern?',
        a: 'A material pattern',
        b: 'A combination pattern',
        c: 'A pattern that treats individual objects and compositions uniformly',
        d: 'A graphics pattern',
        mmr: 170,
        tags: ["design-patterns", "composite", "architecture"]
    },
    {
        question: 'What is the purpose of database prepared statements?',
        a: 'To prepare backups',
        b: 'To format queries',
        c: 'To prevent SQL injection and improve performance',
        d: 'To create tables',
        mmr: 165,
        tags: ["database", "security", "sql-injection"]
    },
    {
        question: 'What is the difference between shallow routing and deep linking?',
        a: 'Shallow is faster',
        b: 'Deep is newer',
        c: 'Shallow updates URL without full page load, deep linking goes to specific content',
        d: 'They are the same',
        mmr: 165,
        tags: ["routing", "web-development", "navigation"]
    },
    {
        question: 'What is the Builder pattern?',
        a: 'A construction pattern',
        b: 'A compilation pattern',
        c: 'A pattern that constructs complex objects step by step',
        d: 'A deployment pattern',
        mmr: 165,
        tags: ["design-patterns", "builder", "architecture"]
    },
    {
        question: 'What is the purpose of ETL processes?',
        a: 'To transfer files',
        b: 'To encrypt data',
        c: 'To Extract, Transform, and Load data between systems',
        d: 'To test code',
        mmr: 175,
        tags: ["data-engineering", "etl", "pipelines"]
    },
    {
        question: 'What is the difference between server-side and client-side rendering?',
        a: 'Server-side is newer',
        b: 'Client-side is faster',
        c: 'Server-side renders on server, client-side renders in browser',
        d: 'They are identical',
        mmr: 165,
        tags: ["rendering", "ssr", "csr"]
    },
    {
        question: 'What is the Prototype pattern?',
        a: 'A testing pattern',
        b: 'A planning pattern',
        c: 'A pattern that creates objects by cloning prototypes',
        d: 'A design pattern',
        mmr: 165,
        tags: ["design-patterns", "prototype", "architecture"]
    },
    {
        question: 'What is the purpose of database ACID properties?',
        a: 'To test databases',
        b: 'To encrypt data',
        c: 'To ensure reliable transaction processing',
        d: 'To speed up queries',
        mmr: 170,
        tags: ["database", "acid", "transactions"]
    },
    {
        question: 'What is the difference between imperative and declarative programming?',
        a: 'Imperative is newer',
        b: 'Declarative is faster',
        c: 'Imperative describes how, declarative describes what',
        d: 'They are the same',
        mmr: 165,
        tags: ["programming-paradigms", "fundamentals", "concepts"]
    },
    {
        question: 'What is the Facade pattern?',
        a: 'A UI pattern',
        b: 'A frontend pattern',
        c: 'A pattern that provides simplified interface to complex subsystem',
        d: 'A design pattern',
        mmr: 165,
        tags: ["design-patterns", "facade", "architecture"]
    },
    {
        question: 'What is the purpose of database materialized views?',
        a: 'To view materials',
        b: 'To backup data',
        c: 'To store query results physically for faster access',
        d: 'To create tables',
        mmr: 175,
        tags: ["database", "materialized-views", "performance"]
    },
    {
        question: 'What is the difference between pessimistic and optimistic UI updates?',
        a: 'Pessimistic is faster',
        b: 'Optimistic is deprecated',
        c: 'Pessimistic waits for server, optimistic updates immediately',
        d: 'They are the same',
        mmr: 170,
        tags: ["ui", "ux", "state-management"]
    },
    {
        question: 'What is the Abstract Factory pattern?',
        a: 'A theoretical pattern',
        b: 'A manufacturing pattern',
        c: 'A pattern that creates families of related objects',
        d: 'A testing pattern',
        mmr: 175,
        tags: ["design-patterns", "abstract-factory", "architecture"]
    },
    {
        question: 'What is the purpose of database denormalization?',
        a: 'To corrupt data',
        b: 'To delete data',
        c: 'To improve read performance by adding redundancy',
        d: 'To backup data',
        mmr: 170,
        tags: ["database", "denormalization", "optimization"]
    },
    {
        question: 'What is the difference between containers and VMs in terms of isolation?',
        a: 'Containers are more isolated',
        b: 'VMs are lightweight',
        c: 'VMs provide stronger isolation with separate OS instances',
        d: 'They provide identical isolation',
        mmr: 175,
        tags: ["containers", "virtualization", "security"]
    },
    {
        question: 'What is the Iterator pattern?',
        a: 'A loop pattern',
        b: 'A counting pattern',
        c: 'A pattern that provides sequential access to elements without exposing structure',
        d: 'A traversal pattern',
        mmr: 165,
        tags: ["design-patterns", "iterator", "architecture"]
    },
    {
        question: 'What is the purpose of database connection timeouts?',
        a: 'To save time',
        b: 'To close databases',
        c: 'To prevent hanging connections and free resources',
        d: 'To speed up queries',
        mmr: 160,
        tags: ["database", "configuration", "resource-management"]
    },
    {
        question: 'What is the difference between saga pattern and two-phase commit?',
        a: 'Saga is older',
        b: '2PC is deprecated',
        c: 'Saga uses compensating transactions, 2PC uses locking',
        d: 'They are the same',
        mmr: 185,
        tags: ["distributed-systems", "transactions", "patterns"]
    },
    {
        question: 'What is dependency inversion principle?',
        a: 'Reversing dependencies',
        b: 'Removing dependencies',
        c: 'High-level modules should not depend on low-level modules',
        d: 'Injecting dependencies',
        mmr: 175,
        tags: ["solid", "design-principles", "architecture"]
    },
    {
        question: 'What is the purpose of health checks in microservices?',
        a: 'To check code health',
        b: 'To monitor developers',
        c: 'To verify service availability and readiness',
        d: 'To test performance',
        mmr: 170,
        tags: ["microservices", "health-checks", "monitoring"]
    },
    {
        question: 'What is the difference between horizontal pod autoscaling and vertical scaling?',
        a: 'HPA is older',
        b: 'Vertical is automatic',
        c: 'HPA adds more pods, vertical increases pod resources',
        d: 'They are identical',
        mmr: 175,
        tags: ["kubernetes", "scaling", "infrastructure"]
    },
    {
        question: 'What is the null object pattern?',
        a: 'A pattern for null values',
        b: 'A validation pattern',
        c: 'A pattern that uses object with neutral behavior instead of null',
        d: 'A deletion pattern',
        mmr: 170,
        tags: ["design-patterns", "null-object", "architecture"]
    },
    {
        question: 'What is the purpose of database query optimization?',
        a: 'To write better SQL',
        b: 'To fix bugs',
        c: 'To improve query execution time and resource usage',
        d: 'To format output',
        mmr: 165,
        tags: ["database", "optimization", "performance"]
    },
    {
        question: 'What is the difference between synchronous and asynchronous APIs?',
        a: 'Synchronous is faster',
        b: 'Asynchronous is older',
        c: 'Synchronous blocks waiting for response, asynchronous continues execution',
        d: 'They are identical',
        mmr: 160,
        tags: ["api", "async", "programming"]
    },
    {
        question: 'What is the object pool pattern?',
        a: 'A database pattern',
        b: 'A memory pattern',
        c: 'A pattern that reuses objects to avoid expensive creation',
        d: 'A storage pattern',
        mmr: 170,
        tags: ["design-patterns", "object-pool", "performance"]
    },
    {
        question: 'What is the purpose of API gateways?',
        a: 'To create APIs',
        b: 'To test APIs',
        c: 'To provide single entry point and manage cross-cutting concerns',
        d: 'To delete APIs',
        mmr: 175,
        tags: ["api-gateway", "microservices", "architecture"]
    },
    {
        question: 'What is the difference between hot and cold observables?',
        a: 'Hot is faster',
        b: 'Cold is deprecated',
        c: 'Hot shares execution, cold creates new execution per subscriber',
        d: 'They are the same',
        mmr: 180,
        tags: ["reactive-programming", "observables", "rxjs"]
    },
    {
        question: 'What is the specification pattern?',
        a: 'A documentation pattern',
        b: 'A requirements pattern',
        c: 'A pattern that encapsulates business rules into reusable objects',
        d: 'A testing pattern',
        mmr: 175,
        tags: ["design-patterns", "specification", "business-logic"]
    },
    {
        question: 'What is the purpose of database write-ahead logging?',
        a: 'To write logs',
        b: 'To debug queries',
        c: 'To ensure durability by logging changes before applying them',
        d: 'To monitor performance',
        mmr: 180,
        tags: ["database", "wal", "durability"]
    },
    {
        question: 'What is the difference between REST and RPC?',
        a: 'REST is older',
        b: 'RPC is stateless',
        c: 'REST is resource-oriented, RPC is action-oriented',
        d: 'They are identical',
        mmr: 170,
        tags: ["api", "rest", "rpc"]
    },
    {
        question: 'What is the lazy initialization pattern?',
        a: 'A performance problem',
        b: 'A caching pattern',
        c: 'A pattern that delays object creation until first use',
        d: 'A loading pattern',
        mmr: 165,
        tags: ["design-patterns", "lazy-initialization", "performance"]
    },
    {
        question: 'What is the purpose of database read replicas?',
        a: 'To backup data',
        b: 'To write data',
        c: 'To scale read operations and improve availability',
        d: 'To delete data',
        mmr: 170,
        tags: ["database", "replication", "scalability"]
    },
    {
        question: 'What is the difference between mutable and immutable data structures?',
        a: 'Mutable is faster',
        b: 'Immutable is deprecated',
        c: 'Mutable can be changed, immutable cannot be modified',
        d: 'They are the same',
        mmr: 160,
        tags: ["data-structures", "immutability", "programming"]
    },
    {
        question: 'What is the money pattern?',
        a: 'A payment pattern',
        b: 'A currency pattern',
        c: 'A pattern for handling monetary values with currency',
        d: 'A financial pattern',
        mmr: 170,
        tags: ["design-patterns", "domain-driven-design", "money"]
    },
    {
        question: 'What is the purpose of database query caching?',
        a: 'To store queries',
        b: 'To write better SQL',
        c: 'To cache query results for faster repeated access',
        d: 'To log queries',
        mmr: 165,
        tags: ["database", "caching", "performance"]
    },
    {
        question: 'What is the difference between optimistic and pessimistic concurrency control?',
        a: 'Optimistic is faster',
        b: 'Pessimistic is newer',
        c: 'Optimistic checks conflicts at commit, pessimistic prevents conflicts upfront',
        d: 'They are identical',
        mmr: 180,
        tags: ["database", "concurrency", "locking"]
    },
    {
        question: 'What is the special case pattern?',
        a: 'An edge case handler',
        b: 'An error pattern',
        c: 'A pattern that handles special cases with polymorphism instead of conditionals',
        d: 'A validation pattern',
        mmr: 170,
        tags: ["design-patterns", "special-case", "architecture"]
    },
    {
        question: 'What is the purpose of database partitioning?',
        a: 'To separate tables',
        b: 'To backup data',
        c: 'To divide large tables for better performance and manageability',
        d: 'To encrypt data',
        mmr: 175,
        tags: ["database", "partitioning", "scalability"]
    },
    {
        question: 'What is the difference between service discovery and load balancing?',
        a: 'Discovery is newer',
        b: 'Load balancing is deprecated',
        c: 'Discovery finds services, load balancing distributes traffic',
        d: 'They are the same',
        mmr: 175,
        tags: ["microservices", "service-discovery", "load-balancing"]
    },
    {
        question: 'What is the event sourcing pattern?',
        a: 'A logging pattern',
        b: 'An analytics pattern',
        c: 'A pattern that stores state changes as sequence of events',
        d: 'A monitoring pattern',
        mmr: 185,
        tags: ["design-patterns", "event-sourcing", "architecture"]
    },
    {
        question: 'What is the purpose of database vacuum operations?',
        a: 'To clean tables',
        b: 'To delete data',
        c: 'To reclaim space and update statistics',
        d: 'To backup data',
        mmr: 170,
        tags: ["database", "maintenance", "postgresql"]
    },
    {
        question: 'What is the difference between polling and webhooks?',
        a: 'Polling is real-time',
        b: 'Webhooks are slower',
        c: 'Polling requests updates periodically, webhooks push updates when they occur',
        d: 'They are identical',
        mmr: 165,
        tags: ["api", "polling", "webhooks"]
    },
    {
        question: 'What is the strangler fig pattern?',
        a: 'A tree pattern',
        b: 'A deployment pattern',
        c: 'A pattern for gradually replacing legacy systems',
        d: 'A testing pattern',
        mmr: 180,
        tags: ["design-patterns", "legacy-modernization", "migration"]
    },
    {
        question: 'What is the purpose of database table locking?',
        a: 'To secure data',
        b: 'To speed up queries',
        c: 'To prevent concurrent modifications and ensure consistency',
        d: 'To backup tables',
        mmr: 165,
        tags: ["database", "locking", "concurrency"]
    },
    {
        question: 'What is the difference between active-active and active-passive failover?',
        a: 'Active-active is older',
        b: 'Active-passive is faster',
        c: 'Active-active runs on multiple nodes, active-passive has standby nodes',
        d: 'They are identical',
        mmr: 175,
        tags: ["high-availability", "failover", "architecture"]
    },
    {
        question: 'What is the CQRS pattern?',
        a: 'A query pattern',
        b: 'A database pattern',
        c: 'A pattern that separates read and write operations',
        d: 'A caching pattern',
        mmr: 185,
        tags: ["design-patterns", "cqrs", "architecture"]
    },
    {
        question: 'What is the purpose of database isolation levels?',
        a: 'To isolate databases',
        b: 'To secure data',
        c: 'To control how transaction changes are visible to other transactions',
        d: 'To improve performance',
        mmr: 180,
        tags: ["database", "isolation", "transactions"]
    },
    {
        question: 'What is the difference between forward proxy and reverse proxy?',
        a: 'Forward is faster',
        b: 'Reverse is older',
        c: 'Forward proxies for clients, reverse proxies for servers',
        d: 'They are the same',
        mmr: 170,
        tags: ["networking", "proxy", "infrastructure"]
    },
    {
        question: 'What is the service locator pattern?',
        a: 'A GPS pattern',
        b: 'A discovery pattern',
        c: 'A pattern that provides central registry for locating services',
        d: 'A routing pattern',
        mmr: 170,
        tags: ["design-patterns", "service-locator", "architecture"]
    },
    {
        question: 'What is the purpose of database connection pooling parameters?',
        a: 'To count connections',
        b: 'To secure connections',
        c: 'To configure pool size, timeouts, and connection lifecycle',
        d: 'To monitor connections',
        mmr: 165,
        tags: ["database", "connection-pooling", "configuration"]
    },
    {
        question: 'What is the difference between thread pool and process pool?',
        a: 'Thread pool is newer',
        b: 'Process pool is faster',
        c: 'Thread pool uses threads, process pool uses separate processes',
        d: 'They are identical',
        mmr: 175,
        tags: ["concurrency", "threading", "multiprocessing"]
    },
    {
        question: 'What is the unit of work pattern?',
        a: 'A measurement pattern',
        b: 'A testing pattern',
        c: 'A pattern that maintains list of objects affected by transaction',
        d: 'A work tracking pattern',
        mmr: 175,
        tags: ["design-patterns", "unit-of-work", "transactions"]
    },
    {
        question: 'What is the purpose of database explain plans?',
        a: 'To explain queries',
        b: 'To document code',
        c: 'To show how database executes queries for optimization',
        d: 'To validate SQL',
        mmr: 170,
        tags: ["database", "query-optimization", "explain-plan"]
    },
    {
        question: 'What is the difference between eventual consistency and causal consistency?',
        a: 'Eventual is stronger',
        b: 'Causal is deprecated',
        c: 'Causal preserves cause-effect relationships, eventual does not',
        d: 'They are the same',
        mmr: 185,
        tags: ["distributed-systems", "consistency", "cap-theorem"]
    },
    {
        question: 'What is the double dispatch pattern?',
        a: 'A messaging pattern',
        b: 'A routing pattern',
        c: 'A pattern that uses two polymorphic dispatches',
        d: 'A deployment pattern',
        mmr: 180,
        tags: ["design-patterns", "double-dispatch", "polymorphism"]
    },
    {
        question: 'What is the purpose of database WAL archiving?',
        a: 'To save space',
        b: 'To backup logs',
        c: 'To enable point-in-time recovery and replication',
        d: 'To improve performance',
        mmr: 180,
        tags: ["database", "backup", "wal"]
    },
    {
        question: 'What is the difference between stateful sets and deployments in Kubernetes?',
        a: 'StatefulSets are older',
        b: 'Deployments are stateful',
        c: 'StatefulSets maintain persistent identity, Deployments do not',
        d: 'They are identical',
        mmr: 180,
        tags: ["kubernetes", "statefulsets", "deployments"]
    },
    {
        question: 'What is the identity map pattern?',
        a: 'A security pattern',
        b: 'An authentication pattern',
        c: 'A pattern that ensures each object loaded from database only once',
        d: 'A mapping pattern',
        mmr: 175,
        tags: ["design-patterns", "identity-map", "orm"]
    },
    {
        question: 'What is the purpose of database checkpoints?',
        a: 'To save progress',
        b: 'To test databases',
        c: 'To write dirty pages to disk and mark recovery point',
        d: 'To validate data',
        mmr: 175,
        tags: ["database", "checkpoints", "recovery"]
    },
    {
        question: 'What is the difference between fan-out and fan-in messaging patterns?',
        a: 'Fan-out is faster',
        b: 'Fan-in is deprecated',
        c: 'Fan-out broadcasts to multiple consumers, fan-in aggregates from multiple sources',
        d: 'They are the same',
        mmr: 175,
        tags: ["messaging", "patterns", "architecture"]
    },
    {
        question: 'What is the data mapper pattern?',
        a: 'A visualization pattern',
        b: 'A transformation pattern',
        c: 'A pattern that moves data between objects and database',
        d: 'A migration pattern',
        mmr: 175,
        tags: ["design-patterns", "data-mapper", "orm"]
    },
    {
        question: 'What is the purpose of database row-level security?',
        a: 'To encrypt rows',
        b: 'To lock rows',
        c: 'To control which rows users can access',
        d: 'To validate rows',
        mmr: 175,
        tags: ["database", "security", "row-level-security"]
    },
    {
        question: 'What is the difference between blue-green and canary deployments?',
        a: 'Blue-green is newer',
        b: 'Canary is faster',
        c: 'Blue-green switches completely, canary gradually rolls out',
        d: 'They are identical',
        mmr: 175,
        tags: ["devops", "deployment", "strategies"]
    },
    {
        question: 'What is the extension object pattern?',
        a: 'A plugin pattern',
        b: 'A module pattern',
        c: 'A pattern that adds functionality without modifying original class',
        d: 'An inheritance pattern',
        mmr: 175,
        tags: ["design-patterns", "extension-object", "architecture"]
    },
    {
        question: 'What is the purpose of database query hints?',
        a: 'To help developers',
        b: 'To document queries',
        c: 'To influence query optimizer decisions',
        d: 'To validate SQL',
        mmr: 175,
        tags: ["database", "query-optimization", "hints"]
    },
    {
        question: 'What is the difference between async/await and callbacks?',
        a: 'Async/await is slower',
        b: 'Callbacks are newer',
        c: 'Async/await provides cleaner syntax and better error handling',
        d: 'They are identical',
        mmr: 165,
        tags: ["javascript", "async", "promises"]
    },
    {
        question: 'What is the marker interface pattern?',
        a: 'A highlighting pattern',
        b: 'A tagging pattern',
        c: 'An interface with no methods used to mark classes',
        d: 'A documentation pattern',
        mmr: 170,
        tags: ["design-patterns", "marker-interface", "java"]
    },
    {
        question: 'What is the purpose of database connection retry logic?',
        a: 'To test connections',
        b: 'To count retries',
        c: 'To handle transient failures and improve reliability',
        d: 'To monitor connections',
        mmr: 165,
        tags: ["database", "resilience", "error-handling"]
    },
    {
        question: 'What is the difference between graceful shutdown and forced shutdown?',
        a: 'Graceful is faster',
        b: 'Forced is safer',
        c: 'Graceful completes pending work, forced terminates immediately',
        d: 'They are the same',
        mmr: 170,
        tags: ["systems", "shutdown", "reliability"]
    },
    {
        question: 'What is the blackboard pattern?',
        a: 'A teaching pattern',
        b: 'A learning pattern',
        c: 'A pattern where multiple systems work on shared data structure',
        d: 'A visualization pattern',
        mmr: 180,
        tags: ["design-patterns", "blackboard", "architecture"]
    },
    {
        question: 'What is the purpose of database statement timeout?',
        a: 'To save time',
        b: 'To test queries',
        c: 'To prevent long-running queries from blocking resources',
        d: 'To improve performance',
        mmr: 165,
        tags: ["database", "configuration", "resource-management"]
    },
    {
        question: 'What is the difference between application-level and database-level caching?',
        a: 'Application is faster',
        b: 'Database is newer',
        c: 'Application caching is in app memory, database caching is in DBMS',
        d: 'They are identical',
        mmr: 170,
        tags: ["caching", "architecture", "performance"]
    },
    {
        question: 'What is the thread-specific storage pattern?',
        a: 'A memory pattern',
        b: 'A security pattern',
        c: 'A pattern that provides separate storage for each thread',
        d: 'A caching pattern',
        mmr: 175,
        tags: ["design-patterns", "threading", "concurrency"]
    },
    {
        question: 'What is the purpose of database autovacuum?',
        a: 'To delete data automatically',
        b: 'To backup automatically',
        c: 'To automatically reclaim storage and update statistics',
        d: 'To optimize queries automatically',
        mmr: 170,
        tags: ["database", "maintenance", "postgresql"]
    },
    {
        question: 'What is the difference between N+1 query problem and batch loading?',
        a: 'N+1 is optimized',
        b: 'Batch is deprecated',
        c: 'N+1 causes multiple queries, batch loading fetches data efficiently',
        d: 'They are the same',
        mmr: 175,
        tags: ["database", "optimization", "n+1-problem"]
    },
    {
        question: 'What is the pipes and filters pattern?',
        a: 'A plumbing pattern',
        b: 'A streaming pattern',
        c: 'A pattern that processes data through series of processing steps',
        d: 'A water pattern',
        mmr: 175,
        tags: ["design-patterns", "pipes-filters", "architecture"]
    },
    {
        question: 'What is the purpose of database write concern?',
        a: 'To worry about writes',
        b: 'To log writes',
        c: 'To specify acknowledgment level for write operations',
        d: 'To validate writes',
        mmr: 175,
        tags: ["database", "mongodb", "consistency"]
    },
    {
        question: 'What is the difference between optimistic concurrency and version stamps?',
        a: 'Optimistic is newer',
        b: 'Version stamps are deprecated',
        c: 'Version stamps are a technique to implement optimistic concurrency',
        d: 'They are unrelated',
        mmr: 180,
        tags: ["database", "concurrency", "versioning"]
    },
    {
        question: 'What is the balking pattern?',
        a: 'An error pattern',
        b: 'A rejection pattern',
        c: 'A pattern that prevents operation if object is in inappropriate state',
        d: 'A validation pattern',
        mmr: 175,
        tags: ["design-patterns", "balking", "concurrency"]
    },
    {
        question: 'What is the purpose of database read concern?',
        a: 'To worry about reads',
        b: 'To log reads',
        c: 'To specify consistency level for read operations',
        d: 'To validate reads',
        mmr: 175,
        tags: ["database", "mongodb", "consistency"]
    },
    {
        question: 'What is the difference between pessimistic offline lock and optimistic offline lock?',
        a: 'Pessimistic is newer',
        b: 'Optimistic is faster',
        c: 'Pessimistic locks immediately, optimistic checks at save',
        d: 'They are the same',
        mmr: 185,
        tags: ["design-patterns", "locking", "distributed-systems"]
    },
    {
        question: 'What is the scheduler pattern?',
        a: 'A calendar pattern',
        b: 'A timing pattern',
        c: 'A pattern that controls when operations execute',
        d: 'A planning pattern',
        mmr: 170,
        tags: ["design-patterns", "scheduler", "concurrency"]
    },
    {
        question: 'What is the purpose of database coarse-grained locks?',
        a: 'To lock roughly',
        b: 'To improve security',
        c: 'To lock larger portions of data for simplicity',
        d: 'To prevent deadlocks',
        mmr: 175,
        tags: ["database", "locking", "concurrency"]
    },
    {
        question: 'What is the difference between implicit and explicit locking?',
        a: 'Implicit is manual',
        b: 'Explicit is automatic',
        c: 'Implicit is automatic by system, explicit is manual by developer',
        d: 'They are identical',
        mmr: 170,
        tags: ["database", "locking", "transactions"]
    }
];
exports.default = midLevelDevQuestions;
