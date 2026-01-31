"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midLevelDevQuestions = [
    {
        question: 'What is the main difference between SQL and NoSQL databases?',
        a: 'SQL databases are always faster than NoSQL',
        b: 'NoSQL is newer',
        c: 'SQL uses structured schemas while NoSQL is schema-flexible',
        d: 'SQL requires predefined schemas while NoSQL allows flexible structures',
        mmr: 150,
        tags: ["Database & Data Persistence"]
    },
    {
        question: 'What is the purpose of dependency injection?',
        a: 'To make code run faster and more efficiently',
        b: 'To optimize speed',
        c: 'To decouple components and improve testability',
        d: 'To invert control and reduce tight coupling',
        mmr: 160,
        tags: ["Architecture & Design Patterns", "Testing & Quality Assurance"]
    },
    {
        question: 'What does the SOLID principle "S" stand for?',
        a: 'System Design methodology principle',
        b: 'Secure Operations',
        c: 'Single Responsibility Principle',
        d: 'Separation of Concerns Principle',
        mmr: 155,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the difference between authentication and authorization?',
        a: 'Authentication is older than authorization technology',
        b: 'Authorization first',
        c: 'Authentication verifies identity, authorization verifies permissions',
        d: 'Authentication proves who you are, authorization grants access rights',
        mmr: 145,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is a closure in JavaScript?',
        a: 'A method for closing browser windows and tabs',
        b: 'A scope pattern',
        c: 'A function that has access to its outer scope even after the outer function returns',
        d: 'A function that maintains lexical scope after parent function execution',
        mmr: 165,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of Docker containers?',
        a: 'To permanently store database records and backups',
        b: 'To isolate apps',
        c: 'To package applications with their dependencies for consistent deployment',
        d: 'To create isolated environments with bundled dependencies',
        mmr: 170,
        tags: ["DevOps & Infrastructure"]
    },
    {
        question: 'What is the CAP theorem in distributed systems?',
        a: 'Code Application Protocol in distributed computing',
        b: 'Create Alter Purge',
        c: 'Consistency, Availability, Partition tolerance',
        d: 'You can only guarantee two of: Consistency, Availability, Partition tolerance',
        mmr: 180,
        tags: ["Distributed Systems & Microservices"]
    },
    {
        question: 'What is the difference between PUT and PATCH HTTP methods?',
        a: 'PUT is always faster than PATCH in performance',
        b: 'PATCH is faster',
        c: 'PUT replaces entire resource, PATCH partially updates it',
        d: 'PUT requires full representation, PATCH allows partial modifications',
        mmr: 150,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is memoization in programming?',
        a: 'The process of writing detailed code documentation',
        b: 'Storing values',
        c: 'Caching function results to avoid repeated calculations',
        d: 'A technique to store expensive function outputs',
        mmr: 165,
        tags: ["Performance & Optimization"]
    },
    {
        question: 'What is the purpose of a load balancer?',
        a: 'To compress and optimize file sizes for storage',
        b: 'To manage traffic',
        c: 'To distribute network traffic across multiple servers',
        d: 'To route incoming requests among available servers',
        mmr: 160,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"]
    },
    {
        question: 'What is the difference between Promise.all() and Promise.race()?',
        a: 'Promise.race() is deprecated in modern JavaScript',
        b: 'Promise.race() old',
        c: 'Promise.all() waits for all promises, Promise.race() resolves when the first promise settles',
        d: 'Promise.all() requires all to complete, Promise.race() returns first finished',
        mmr: 170,
        tags: ["Concurrency & Async Programming"]
    },
    {
        question: 'What is the purpose of indexing in databases?',
        a: 'To automatically count the number of records in tables',
        b: 'To organize data',
        c: 'To improve query performance by creating data structures for faster lookups',
        d: 'To create auxiliary structures that speed up data retrieval',
        mmr: 155,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the Observer pattern?',
        a: 'A technique used for debugging code in production',
        b: 'A notification system',
        c: 'A pattern where objects subscribe to and receive notifications from a subject',
        d: 'A pattern enabling publish-subscribe event handling',
        mmr: 165,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the difference between cookies and localStorage?',
        a: 'Cookies are always faster than localStorage for access',
        b: 'localStorage older',
        c: 'Cookies are sent with HTTP requests, localStorage is client-side only',
        d: 'Cookies auto-transmit to server, localStorage stays in browser',
        mmr: 150,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is a race condition?',
        a: 'When program code executes too fast for the system',
        b: 'A timing issue',
        c: 'When multiple processes access shared resources concurrently causing unpredictable results',
        d: 'When execution order affects outcome due to concurrent access',
        mmr: 175,
        tags: ["Concurrency & Async Programming"]
    },
    {
        question: 'What is the purpose of middleware in web frameworks?',
        a: 'To permanently store application data in databases',
        b: 'To handle requests',
        c: 'To process requests before they reach route handlers',
        d: 'To intercept and transform requests/responses',
        mmr: 160,
        tags: ["Architecture & Design Patterns", "API Design & Communication"]
    },
    {
        question: 'What is the difference between abstract classes and interfaces?',
        a: 'Abstract classes are always faster in execution performance',
        b: 'Interfaces deprecated',
        c: 'Abstract classes can have implementation, interfaces define contracts only',
        d: 'Abstract classes provide partial implementation, interfaces specify signatures',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is a deadlock in concurrent programming?',
        a: 'When a program crashes due to memory overflow',
        b: 'When processes block',
        c: 'When two or more processes wait indefinitely for each other to release resources',
        d: 'When circular dependencies prevent any progress',
        mmr: 180,
        tags: ["Concurrency & Async Programming"]
    },
    {
        question: 'What is the purpose of connection pooling?',
        a: 'To pool and organize user session connections',
        b: 'To manage connections',
        c: 'To reuse database connections for better performance',
        d: 'To maintain a cache of reusable connections',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between horizontal and vertical scaling?',
        a: 'Horizontal scaling is always cheaper than vertical',
        b: 'Vertical is newer',
        c: 'Horizontal adds more machines, vertical increases resources of existing machines',
        d: 'Horizontal scales out with servers, vertical scales up with power',
        mmr: 160,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"]
    },
    {
        question: 'What is the purpose of debouncing in JavaScript?',
        a: 'To automatically fix bugs in JavaScript code',
        b: 'To control execution',
        c: 'To limit the rate at which a function is called',
        d: 'To delay execution until activity stops',
        mmr: 170,
        tags: ["Performance & Optimization"]
    },
    {
        question: 'What is a service mesh in microservices architecture?',
        a: 'A specialized type of database for microservices',
        b: 'A communication layer',
        c: 'An infrastructure layer that handles service-to-service communication',
        d: 'A dedicated proxy layer managing inter-service networking',
        mmr: 185,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"]
    },
    {
        question: 'What is the difference between optimistic and pessimistic locking?',
        a: 'Optimistic locking is always faster in performance',
        b: 'Pessimistic deprecated',
        c: 'Optimistic assumes conflicts are rare, pessimistic locks resources immediately',
        d: 'Optimistic validates before commit, pessimistic prevents concurrent access',
        mmr: 175,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"]
    },
    {
        question: 'What is the purpose of a reverse proxy?',
        a: 'To reverse the flow of code execution logic',
        b: 'To forward requests',
        c: 'To sit in front of web servers and forward client requests',
        d: 'To act as intermediary receiving requests for backend servers',
        mmr: 165,
        tags: ["DevOps & Infrastructure", "Distributed Systems & Microservices"]
    },
    {
        question: 'What is the Singleton pattern?',
        a: 'A pattern designed for single file applications',
        b: 'A class pattern',
        c: 'A pattern that restricts instantiation of a class to one instance',
        d: 'A pattern ensuring only one object exists',
        mmr: 160,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is eventual consistency in distributed systems?',
        a: 'Data is always immediately consistent across nodes',
        b: 'Data synchronizes',
        c: 'Data becomes consistent over time if no new updates are made',
        d: 'Replicas converge to same state given enough time',
        mmr: 180,
        tags: ["Distributed Systems & Microservices"]
    },
    {
        question: 'What is the purpose of a Content Delivery Network (CDN)?',
        a: 'To store database backups across multiple locations',
        b: 'To cache content',
        c: 'To distribute content across geographically dispersed servers for faster delivery',
        d: 'To serve static assets from edge locations',
        mmr: 155,
        tags: ["Performance & Optimization", "DevOps & Infrastructure"]
    },
    {
        question: 'What is the difference between stateful and stateless applications?',
        a: 'Stateful applications are always faster than stateless',
        b: 'Stateless older',
        c: 'Stateful maintains session data, stateless does not retain client state between requests',
        d: 'Stateful remembers previous interactions, stateless treats each request independently',
        mmr: 165,
        tags: ["Architecture & Design Patterns", "Distributed Systems & Microservices"]
    },
    {
        question: 'What is the Factory pattern?',
        a: 'A pattern used in manufacturing software processes',
        b: 'A creation pattern',
        c: 'A pattern that provides an interface for creating objects without specifying exact classes',
        d: 'A pattern delegating object instantiation to subclasses',
        mmr: 165,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of message queues?',
        a: 'To queue and organize database queries for execution',
        b: 'To buffer messages',
        c: 'To enable asynchronous communication between services',
        d: 'To decouple services with buffered messaging',
        mmr: 175,
        tags: ["Distributed Systems & Microservices", "Concurrency & Async Programming"]
    },
    {
        question: 'What is the difference between authentication tokens and session cookies?',
        a: 'Authentication tokens are always slower than cookies',
        b: 'Cookies more secure',
        c: 'Tokens are stateless and can be used across domains, cookies are stateful',
        d: 'Tokens enable stateless auth across domains, cookies require server sessions',
        mmr: 170,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is the Strategy pattern?',
        a: 'A business planning methodology for projects',
        b: 'An algorithm pattern',
        c: 'A pattern that defines a family of algorithms and makes them interchangeable',
        d: 'A pattern encapsulating algorithms enabling runtime selection',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database normalization?',
        a: 'To make database data appear normal and standard',
        b: 'To structure data',
        c: 'To organize data to reduce redundancy and improve integrity',
        d: 'To eliminate redundancy through structured decomposition',
        mmr: 160,
        tags: ["Database & Data Persistence"]
    },
    {
        question: 'What is a webhook?',
        a: 'A fishing tool used in software development',
        b: 'An API callback',
        c: 'An HTTP callback that sends real-time data to other applications',
        d: 'An event-driven HTTP callback for application integration',
        mmr: 155,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is the difference between shallow copy and deep copy?',
        a: 'Shallow copy is always faster in performance',
        b: 'Deep deprecated',
        c: 'Shallow copies references, deep copies create independent copies of nested objects',
        d: 'Shallow duplicates references, deep clones entire object tree',
        mmr: 165,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database transactions?',
        a: 'To transfer money between database accounts',
        b: 'To group operations',
        c: 'To group operations that must succeed or fail together atomically',
        d: 'To ensure ACID properties for grouped operations',
        mmr: 170,
        tags: ["Database & Data Persistence"]
    },
    {
        question: 'What is the Adapter pattern?',
        a: 'A hardware adapter for connecting devices',
        b: 'An interface converter',
        c: 'A pattern that allows incompatible interfaces to work together',
        d: 'A pattern converting one interface to another',
        mmr: 165,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of circuit breakers in microservices?',
        a: 'To break code execution in microservices',
        b: 'To handle failures',
        c: 'To prevent cascading failures by stopping calls to failing services',
        d: 'To detect failures and prevent further calls temporarily',
        mmr: 185,
        tags: ["Distributed Systems & Microservices"]
    },
    {
        question: 'What is the difference between encryption and hashing?',
        a: 'Encryption is always faster than hashing algorithms',
        b: 'Hashing newer',
        c: 'Encryption is reversible, hashing is one-way',
        d: 'Encryption uses keys for reversibility, hashing produces irreversible digests',
        mmr: 160,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is the Decorator pattern?',
        a: 'A pattern for designing user interface layouts',
        b: 'A behavior pattern',
        c: 'A pattern that adds behavior to objects dynamically without altering their structure',
        d: 'A pattern wrapping objects to add functionality',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of caching strategies like LRU?',
        a: 'To cache everything permanently in memory',
        b: 'To manage size',
        c: 'To determine which items to evict when cache is full',
        d: 'To implement eviction policies for cache management',
        mmr: 175,
        tags: ["Performance & Optimization"]
    },
    {
        question: 'What is the difference between synchronous and asynchronous replication?',
        a: 'Synchronous replication is always faster than asynchronous',
        b: 'Asynchronous older',
        c: 'Synchronous waits for replication to complete, asynchronous does not',
        d: 'Synchronous blocks until replicated, asynchronous continues immediately',
        mmr: 175,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"]
    },
    {
        question: 'What is the Command pattern?',
        a: 'A pattern for writing terminal command interfaces',
        b: 'A request pattern',
        c: 'A pattern that encapsulates requests as objects',
        d: 'A pattern converting requests into standalone objects',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of rate limiting?',
        a: 'To permanently limit file sizes in applications',
        b: 'To throttle requests',
        c: 'To control the number of requests a client can make in a time period',
        d: 'To enforce request quotas per client',
        mmr: 165,
        tags: ["API Design & Communication", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between mocking and stubbing in testing?',
        a: 'Mocking is newer testing technology than stubbing',
        b: 'Stubbing deprecated',
        c: 'Mocks verify interactions, stubs provide canned responses',
        d: 'Mocks assert behavior, stubs return predetermined values',
        mmr: 170,
        tags: ["Testing & Quality Assurance"]
    },
    {
        question: 'What is the Repository pattern?',
        a: 'A pattern for managing Git repositories',
        b: 'A data access pattern',
        c: 'A pattern that mediates between domain and data mapping layers',
        d: 'A pattern abstracting data access logic',
        mmr: 165,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"]
    },
    {
        question: 'What is the purpose of Blue-Green deployment?',
        a: 'To change application color schemes and themes',
        b: 'To reduce risk',
        c: 'To minimize downtime by running two identical production environments',
        d: 'To enable zero-downtime deployments via environment switching',
        mmr: 175,
        tags: ["DevOps & Infrastructure"]
    },
    {
        question: 'What is the difference between REST and GraphQL?',
        a: 'REST is newer API technology than GraphQL',
        b: 'GraphQL faster',
        c: 'REST uses fixed endpoints, GraphQL allows clients to request specific data',
        d: 'REST defines multiple endpoints, GraphQL uses single endpoint with queries',
        mmr: 170,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is the Proxy pattern?',
        a: 'A network proxy for routing traffic',
        b: 'An access control pattern',
        c: 'A pattern that provides a surrogate or placeholder for another object',
        d: 'A pattern controlling access through intermediary',
        mmr: 165,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database sharding?',
        a: 'To permanently delete unwanted data records',
        b: 'To partition data',
        c: 'To horizontally partition data across multiple databases',
        d: 'To distribute data across servers by partition key',
        mmr: 180,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"]
    },
    {
        question: 'What is idempotency in API design?',
        a: 'APIs that always return the same data format',
        b: 'Consistent results',
        c: 'Operations that produce the same result regardless of how many times they are called',
        d: 'Operations safe to retry without side effects',
        mmr: 175,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is the Chain of Responsibility pattern?',
        a: 'A leadership chain pattern for organizations',
        b: 'A request handling pattern',
        c: 'A pattern where request is passed along a chain of handlers',
        d: 'A pattern enabling sequential request processing',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database views?',
        a: 'To view and display database structure',
        b: 'To simplify queries',
        c: 'To create virtual tables based on queries',
        d: 'To present precomputed query results',
        mmr: 160,
        tags: ["Database & Data Persistence"]
    },
    {
        question: 'What is the difference between TCP and UDP?',
        a: 'TCP is always faster than UDP in performance',
        b: 'UDP newer',
        c: 'TCP is connection-oriented and reliable, UDP is connectionless and faster',
        d: 'TCP guarantees delivery with acknowledgments, UDP sends without confirmation',
        mmr: 165,
        tags: ["Distributed Systems & Microservices"]
    },
    {
        question: 'What is the Template Method pattern?',
        a: 'A pattern for creating document templates',
        b: 'An algorithm pattern',
        c: 'A pattern that defines algorithm skeleton in base class with steps implemented by subclasses',
        d: 'A pattern establishing algorithm structure with customizable steps',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database stored procedures?',
        a: 'To permanently store important data records',
        b: 'To execute logic',
        c: 'To execute precompiled SQL code on the database server',
        d: 'To run business logic directly in database',
        mmr: 165,
        tags: ["Database & Data Persistence"]
    },
    {
        question: 'What is the difference between composition and inheritance?',
        a: 'Composition is always faster in performance',
        b: 'Inheritance newer',
        c: 'Composition builds objects by combining others, inheritance creates hierarchies',
        d: 'Composition favors has-a relationships, inheritance uses is-a relationships',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the State pattern?',
        a: 'A pattern for managing application state',
        b: 'A behavior pattern',
        c: 'A pattern where object behavior changes when its internal state changes',
        d: 'A pattern enabling context-dependent behavior',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of API versioning?',
        a: 'To track and monitor API usage patterns',
        b: 'To manage changes',
        c: 'To maintain backward compatibility while evolving APIs',
        d: 'To support multiple API versions simultaneously',
        mmr: 160,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is the difference between white-box and black-box testing?',
        a: 'White-box testing is automated and black-box is manual',
        b: 'Black-box deprecated',
        c: 'White-box tests internal structure, black-box tests functionality without knowing internals',
        d: 'White-box requires code knowledge, black-box tests from user perspective',
        mmr: 165,
        tags: ["Testing & Quality Assurance"]
    },
    {
        question: 'What is the Visitor pattern?',
        a: 'A pattern for tracking website visitor analytics',
        b: 'An algorithm pattern',
        c: 'A pattern that separates algorithms from objects they operate on',
        d: 'A pattern enabling operations on object structures without modifying classes',
        mmr: 175,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database triggers?',
        a: 'To manually start and stop database servers',
        b: 'To automate actions',
        c: 'To automatically execute code in response to database events',
        d: 'To invoke procedures on INSERT, UPDATE, DELETE',
        mmr: 165,
        tags: ["Database & Data Persistence"]
    },
    {
        question: 'What is the difference between cookies, sessionStorage, and localStorage?',
        a: 'Cookies are always fastest for data retrieval',
        b: 'localStorage oldest',
        c: 'Cookies sent to server, sessionStorage per-tab, localStorage persistent',
        d: 'Cookies auto-send to server, sessionStorage tab-bound, localStorage permanent',
        mmr: 160,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is the Mediator pattern?',
        a: 'A pattern for resolving team conflicts',
        b: 'A communication pattern',
        c: 'A pattern that reduces coupling by centralizing complex communications',
        d: 'A pattern coordinating interactions through central hub',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of containerization vs virtualization?',
        a: 'Containers are older technology than virtual machines',
        b: 'VMs lightweight',
        c: 'Containers share OS kernel, VMs include full OS',
        d: 'Containers virtualize at OS level, VMs virtualize hardware',
        mmr: 175,
        tags: ["DevOps & Infrastructure"]
    },
    {
        question: 'What is CORS and why is it important?',
        a: 'A specialized database protocol for servers',
        b: 'A cross-origin policy',
        c: 'A security mechanism that allows or restricts cross-origin requests',
        d: 'A browser security feature controlling domain access',
        mmr: 165,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is the Memento pattern?',
        a: 'A pattern for managing application memory',
        b: 'A state capture pattern',
        c: 'A pattern that captures and restores object state',
        d: 'A pattern enabling undo functionality',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database foreign keys?',
        a: 'To encrypt sensitive database data fields',
        b: 'To link tables',
        c: 'To enforce referential integrity between tables',
        d: 'To create relationships and constraints',
        mmr: 155,
        tags: ["Database & Data Persistence"]
    },
    {
        question: 'What is the difference between OAuth and JWT?',
        a: 'OAuth is just a token standard format',
        b: 'JWT a protocol',
        c: 'OAuth is an authorization framework, JWT is a token format',
        d: 'OAuth defines authorization flow, JWT encodes claims',
        mmr: 175,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is the Interpreter pattern?',
        a: 'A pattern for translating human languages',
        b: 'A language pattern',
        c: 'A pattern that interprets sentences in a language',
        d: 'A pattern implementing grammar rules for DSLs',
        mmr: 175,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of API throttling?',
        a: 'To deliberately slow down all server responses',
        b: 'To control rate',
        c: 'To limit request rate to prevent abuse',
        d: 'To enforce usage quotas over time windows',
        mmr: 165,
        tags: ["API Design & Communication", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between integration tests and unit tests?',
        a: 'Integration tests are always faster than unit tests',
        b: 'Unit tests deprecated',
        c: 'Unit tests test individual components, integration tests test component interactions',
        d: 'Unit tests isolate single units, integration tests verify combined behavior',
        mmr: 160,
        tags: ["Testing & Quality Assurance"]
    },
    {
        question: 'What is the Flyweight pattern?',
        a: 'A pattern for writing lightweight code',
        b: 'A memory pattern',
        c: 'A pattern that shares common data to reduce memory usage',
        d: 'A pattern using intrinsic state sharing',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"]
    },
    {
        question: 'What is the purpose of database indexes in WHERE clauses?',
        a: 'To automatically format query output results',
        b: 'To optimize queries',
        c: 'To speed up query filtering and searching',
        d: 'To enable quick record lookups',
        mmr: 160,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between microservices and monolithic architecture?',
        a: 'Microservices are older architectural pattern',
        b: 'Monolithic faster',
        c: 'Microservices split app into independent services, monolithic is single codebase',
        d: 'Microservices decompose into services, monolithic unified application',
        mmr: 170,
        tags: ["Architecture & Design Patterns", "Distributed Systems & Microservices"]
    },
    {
        question: 'What is the Bridge pattern?',
        a: 'A networking pattern for connecting systems',
        b: 'A decoupling pattern',
        c: 'A pattern that decouples abstraction from implementation',
        d: 'A pattern separating interface from implementation',
        mmr: 175,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database connection strings?',
        a: 'To permanently create new string data types',
        b: 'To configure connections',
        c: 'To specify parameters needed to connect to a database',
        d: 'To provide server, credentials, and database info',
        mmr: 150,
        tags: ["Database & Data Persistence"]
    },
    {
        question: 'What is eventual consistency vs strong consistency?',
        a: 'Eventual consistency is always faster in performance',
        b: 'Strong deprecated',
        c: 'Strong guarantees immediate consistency, eventual allows temporary inconsistency',
        d: 'Strong ensures synchronous updates, eventual tolerates lag',
        mmr: 180,
        tags: ["Distributed Systems & Microservices"]
    },
    {
        question: 'What is the Composite pattern?',
        a: 'A pattern for building composite materials',
        b: 'A tree pattern',
        c: 'A pattern that treats individual objects and compositions uniformly',
        d: 'A pattern creating tree structures of objects',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database prepared statements?',
        a: 'To prepare database backups and archives',
        b: 'To parameterize queries',
        c: 'To prevent SQL injection and improve performance',
        d: 'To precompile queries for security',
        mmr: 165,
        tags: ["Database & Data Persistence", "API Design & Communication"]
    },
    {
        question: 'What is the difference between shallow routing and deep linking?',
        a: 'Shallow routing is always faster than deep linking',
        b: 'Deep newer',
        c: 'Shallow updates URL without full page load, deep linking goes to specific content',
        d: 'Shallow navigates without reload, deep links to nested routes',
        mmr: 165,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the Builder pattern?',
        a: 'A pattern for building construction projects',
        b: 'An object pattern',
        c: 'A pattern that constructs complex objects step by step',
        d: 'A pattern separating construction from representation',
        mmr: 165,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of ETL processes?',
        a: 'To permanently transfer files between servers',
        b: 'To process data',
        c: 'To Extract, Transform, and Load data between systems',
        d: 'To migrate and process data pipelines',
        mmr: 175,
        tags: ["Database & Data Persistence"]
    },
    {
        question: 'What is the difference between server-side and client-side rendering?',
        a: 'Server-side rendering is always faster than client-side',
        b: 'Client-side faster',
        c: 'Server-side renders on server, client-side renders in browser',
        d: 'Server-side generates HTML on server, client-side uses JavaScript',
        mmr: 165,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"]
    },
    {
        question: 'What is the Prototype pattern?',
        a: 'A pattern for creating software prototypes',
        b: 'A cloning pattern',
        c: 'A pattern that creates objects by cloning prototypes',
        d: 'A pattern using copying instead of construction',
        mmr: 165,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database ACID properties?',
        a: 'To make databases acidic and reactive',
        b: 'To ensure reliability',
        c: 'To ensure reliable transaction processing',
        d: 'To guarantee Atomicity, Consistency, Isolation, Durability',
        mmr: 170,
        tags: ["Database & Data Persistence"]
    },
    {
        question: 'What is the difference between imperative and declarative programming?',
        a: 'Imperative is newer programming paradigm',
        b: 'Declarative faster',
        c: 'Imperative describes how, declarative describes what',
        d: 'Imperative focuses on steps, declarative on outcomes',
        mmr: 165,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the Facade pattern?',
        a: 'A pattern for designing building facades',
        b: 'A simplification pattern',
        c: 'A pattern that provides simplified interface to complex subsystem',
        d: 'A pattern hiding complexity behind simple interface',
        mmr: 165,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database materialized views?',
        a: 'To view and examine database materials',
        b: 'To cache results',
        c: 'To store query results physically for faster access',
        d: 'To precompute and persist query results',
        mmr: 175,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between pessimistic and optimistic UI updates?',
        a: 'Pessimistic UI updates are always faster',
        b: 'Optimistic deprecated',
        c: 'Pessimistic waits for server, optimistic updates immediately',
        d: 'Pessimistic blocks until confirmation, optimistic assumes success',
        mmr: 170,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"]
    },
    {
        question: 'What is the Abstract Factory pattern?',
        a: 'A theoretical pattern for abstract concepts',
        b: 'A factory variation',
        c: 'A pattern that creates families of related objects',
        d: 'A pattern providing interface for creating product families',
        mmr: 175,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database denormalization?',
        a: 'To corrupt and destroy data integrity',
        b: 'To optimize reads',
        c: 'To improve read performance by adding redundancy',
        d: 'To trade storage for query speed',
        mmr: 170,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between containers and VMs in terms of isolation?',
        a: 'Containers provide more isolation than VMs',
        b: 'VMs lightweight',
        c: 'VMs provide stronger isolation with separate OS instances',
        d: 'VMs use hypervisor-level isolation, containers share kernel',
        mmr: 175,
        tags: ["DevOps & Infrastructure"]
    },
    {
        question: 'What is the Iterator pattern?',
        a: 'A pattern for loop programming constructs',
        b: 'A collection pattern',
        c: 'A pattern that provides sequential access to elements without exposing structure',
        d: 'A pattern enabling traversal without revealing internals',
        mmr: 165,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database connection timeouts?',
        a: 'To permanently save time in operations',
        b: 'To prevent hangs',
        c: 'To prevent indefinite waiting for database connections',
        d: 'To release resources after inactivity',
        mmr: 160,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between saga pattern and two-phase commit?',
        a: 'Saga pattern is older than two-phase commit',
        b: '2PC deprecated',
        c: 'Saga uses compensating transactions, 2PC uses locking',
        d: 'Saga coordinates with events, 2PC blocks with locks',
        mmr: 185,
        tags: ["Distributed Systems & Microservices", "Architecture & Design Patterns"]
    },
    {
        question: 'What is dependency inversion principle?',
        a: 'Reversing all dependencies in code architecture',
        b: 'Abstracting dependencies',
        c: 'High-level modules should not depend on low-level modules',
        d: 'Both should depend on abstractions',
        mmr: 175,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of health checks in microservices?',
        a: 'To check overall code health quality',
        b: 'To monitor status',
        c: 'To verify service availability and readiness',
        d: 'To enable automated failure detection',
        mmr: 170,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"]
    },
    {
        question: 'What is the difference between horizontal pod autoscaling and vertical scaling?',
        a: 'HPA is older Kubernetes technology than vertical',
        b: 'Vertical automatic',
        c: 'HPA adds more pods, vertical increases pod resources',
        d: 'HPA scales out replicas, vertical scales up capacity',
        mmr: 175,
        tags: ["DevOps & Infrastructure"]
    },
    {
        question: 'What is the null object pattern?',
        a: 'A pattern for handling null value cases',
        b: 'A default pattern',
        c: 'A pattern that uses object with neutral behavior instead of null',
        d: 'A pattern providing safe default instead of null checks',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database query optimization?',
        a: 'To write better and cleaner SQL queries',
        b: 'To enhance performance',
        c: 'To improve query execution time and resource usage',
        d: 'To minimize execution cost and latency',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between synchronous and asynchronous APIs?',
        a: 'Synchronous APIs are always faster in performance',
        b: 'Asynchronous older',
        c: 'Synchronous blocks waiting for response, asynchronous continues execution',
        d: 'Synchronous blocks caller, asynchronous returns immediately',
        mmr: 160,
        tags: ["API Design & Communication", "Concurrency & Async Programming"]
    },
    {
        question: 'What is the object pool pattern?',
        a: 'A database pooling pattern for connections',
        b: 'A resource pattern',
        c: 'A pattern that reuses objects to avoid expensive creation',
        d: 'A pattern maintaining reusable object cache',
        mmr: 170,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"]
    },
    {
        question: 'What is the purpose of API gateways?',
        a: 'To create and generate new API endpoints',
        b: 'To route requests',
        c: 'To provide single entry point and manage cross-cutting concerns',
        d: 'To centralize routing, auth, and rate limiting',
        mmr: 175,
        tags: ["Distributed Systems & Microservices", "API Design & Communication"]
    },
    {
        question: 'What is the difference between hot and cold observables?',
        a: 'Hot observables are always faster than cold',
        b: 'Cold deprecated',
        c: 'Hot shares execution, cold creates new execution per subscriber',
        d: 'Hot broadcasts to all, cold creates private execution',
        mmr: 180,
        tags: ["Concurrency & Async Programming"]
    },
    {
        question: 'What is the specification pattern?',
        a: 'A pattern for writing documentation and specs',
        b: 'A business pattern',
        c: 'A pattern that encapsulates business rules into reusable objects',
        d: 'A pattern enabling composable business logic',
        mmr: 175,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database write-ahead logging?',
        a: 'To write logs before executing operations',
        b: 'To ensure durability',
        c: 'To ensure durability by logging changes before applying them',
        d: 'To provide crash recovery through persistent log',
        mmr: 180,
        tags: ["Database & Data Persistence"]
    },
    {
        question: 'What is the difference between REST and RPC?',
        a: 'REST is older technology than RPC',
        b: 'RPC stateless',
        c: 'REST is resource-oriented, RPC is action-oriented',
        d: 'REST uses nouns and HTTP methods, RPC uses verbs',
        mmr: 170,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is the lazy initialization pattern?',
        a: 'A performance problem in coding practices',
        b: 'A deferred pattern',
        c: 'A pattern that delays object creation until first use',
        d: 'A pattern deferring instantiation until needed',
        mmr: 165,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"]
    },
    {
        question: 'What is the purpose of database read replicas?',
        a: 'To backup and archive data permanently',
        b: 'To distribute reads',
        c: 'To scale read operations and improve availability',
        d: 'To offload queries from primary database',
        mmr: 170,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"]
    },
    {
        question: 'What is the difference between mutable and immutable data structures?',
        a: 'Mutable structures are always faster in performance',
        b: 'Immutable deprecated',
        c: 'Mutable can be changed, immutable cannot be modified',
        d: 'Mutable allows in-place changes, immutable requires copying',
        mmr: 160,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the money pattern?',
        a: 'A pattern for payment processing systems',
        b: 'A value pattern',
        c: 'A pattern for handling monetary values with currency',
        d: 'A pattern combining amount with currency unit',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database query caching?',
        a: 'To permanently store all queries executed',
        b: 'To optimize performance',
        c: 'To cache query results for faster repeated access',
        d: 'To avoid recomputing identical queries',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between optimistic and pessimistic concurrency control?',
        a: 'Optimistic concurrency is always faster than pessimistic',
        b: 'Pessimistic newer',
        c: 'Optimistic checks conflicts at commit, pessimistic prevents conflicts upfront',
        d: 'Optimistic validates before save, pessimistic locks immediately',
        mmr: 180,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"]
    },
    {
        question: 'What is the special case pattern?',
        a: 'An edge case handler for unusual situations',
        b: 'A polymorphic pattern',
        c: 'A pattern that handles special cases with polymorphism instead of conditionals',
        d: 'A pattern replacing conditionals with subclasses',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database partitioning?',
        a: 'To separate and isolate tables completely',
        b: 'To improve scalability',
        c: 'To divide large tables for better performance and manageability',
        d: 'To distribute data across multiple storage units',
        mmr: 175,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between service discovery and load balancing?',
        a: 'Discovery is newer technology than load balancing',
        b: 'Load balancing deprecated',
        c: 'Discovery finds services, load balancing distributes traffic',
        d: 'Discovery maintains service registry, load balancing routes requests',
        mmr: 175,
        tags: ["Distributed Systems & Microservices"]
    },
    {
        question: 'What is the event sourcing pattern?',
        a: 'A pattern for logging system events',
        b: 'A state pattern',
        c: 'A pattern that stores state changes as sequence of events',
        d: 'A pattern persisting events instead of current state',
        mmr: 185,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"]
    },
    {
        question: 'What is the purpose of database vacuum operations?',
        a: 'To clean and remove all table data',
        b: 'To optimize storage',
        c: 'To reclaim space and update statistics',
        d: 'To defragment and compact database files',
        mmr: 170,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between polling and webhooks?',
        a: 'Polling provides real-time updates immediately',
        b: 'Webhooks slower',
        c: 'Polling requests updates periodically, webhooks push updates when they occur',
        d: 'Polling pulls on schedule, webhooks notify on events',
        mmr: 165,
        tags: ["API Design & Communication"]
    },
    {
        question: 'What is the strangler fig pattern?',
        a: 'A tree growth pattern in nature',
        b: 'A migration pattern',
        c: 'A pattern for gradually replacing legacy systems',
        d: 'A pattern incrementally migrating to new system',
        mmr: 180,
        tags: ["Architecture & Design Patterns", "DevOps & Infrastructure"]
    },
    {
        question: 'What is the purpose of database table locking?',
        a: 'To permanently secure data from access',
        b: 'To control access',
        c: 'To prevent concurrent modifications and ensure consistency',
        d: 'To serialize access during transactions',
        mmr: 165,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"]
    },
    {
        question: 'What is the difference between active-active and active-passive failover?',
        a: 'Active-active is older technology than passive',
        b: 'Active-passive faster',
        c: 'Active-active runs on multiple nodes, active-passive has standby nodes',
        d: 'Active-active load-balances across nodes, active-passive uses backup',
        mmr: 175,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"]
    },
    {
        question: 'What is the CQRS pattern?',
        a: 'A query pattern for databases only',
        b: 'A command pattern',
        c: 'A pattern that separates read and write operations',
        d: 'A pattern using different models for reads and writes',
        mmr: 185,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database isolation levels?',
        a: 'To permanently isolate databases from each other',
        b: 'To manage concurrency',
        c: 'To control how transaction changes are visible to other transactions',
        d: 'To define visibility and locking behavior',
        mmr: 180,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"]
    },
    {
        question: 'What is the difference between forward proxy and reverse proxy?',
        a: 'Forward proxy is always faster than reverse',
        b: 'Reverse older',
        c: 'Forward proxies for clients, reverse proxies for servers',
        d: 'Forward hides clients, reverse hides servers',
        mmr: 170,
        tags: ["DevOps & Infrastructure", "Distributed Systems & Microservices"]
    },
    {
        question: 'What is the service locator pattern?',
        a: 'A GPS location pattern for services',
        b: 'A registry pattern',
        c: 'A pattern that provides central registry for locating services',
        d: 'A pattern maintaining service directory',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database connection pooling parameters?',
        a: 'To count and track all database connections',
        b: 'To manage behavior',
        c: 'To configure pool size, timeouts, and connection lifecycle',
        d: 'To define min/max connections and idle timeout',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between thread pool and process pool?',
        a: 'Thread pool is newer technology than process',
        b: 'Process pool faster',
        c: 'Thread pool uses threads, process pool uses separate processes',
        d: 'Thread pool shares memory, process pool isolates memory',
        mmr: 175,
        tags: ["Concurrency & Async Programming"]
    },
    {
        question: 'What is the unit of work pattern?',
        a: 'A measurement pattern for work units',
        b: 'A transaction pattern',
        c: 'A pattern that maintains list of objects affected by transaction',
        d: 'A pattern tracking changes for batch commit',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"]
    },
    {
        question: 'What is the purpose of database explain plans?',
        a: 'To explain queries to developers clearly',
        b: 'To analyze queries',
        c: 'To show how database executes queries for optimization',
        d: 'To reveal execution strategy and cost',
        mmr: 170,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between eventual consistency and causal consistency?',
        a: 'Eventual consistency is stronger than causal',
        b: 'Causal deprecated',
        c: 'Causal preserves cause-effect relationships, eventual does not',
        d: 'Causal guarantees ordering of related operations',
        mmr: 185,
        tags: ["Distributed Systems & Microservices"]
    },
    {
        question: 'What is the double dispatch pattern?',
        a: 'A messaging pattern for duplicate sends',
        b: 'A polymorphism pattern',
        c: 'A pattern that uses two polymorphic dispatches',
        d: 'A pattern enabling dynamic binding twice',
        mmr: 180,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database WAL archiving?',
        a: 'To permanently save space in storage',
        b: 'To enable recovery',
        c: 'To enable point-in-time recovery and replication',
        d: 'To preserve transaction logs for PITR',
        mmr: 180,
        tags: ["Database & Data Persistence", "DevOps & Infrastructure"]
    },
    {
        question: 'What is the difference between stateful sets and deployments in Kubernetes?',
        a: 'StatefulSets are older Kubernetes feature than deployments',
        b: 'Deployments stateful',
        c: 'StatefulSets maintain persistent identity, Deployments do not',
        d: 'StatefulSets provide stable network IDs, Deployments ephemeral',
        mmr: 180,
        tags: ["DevOps & Infrastructure"]
    },
    {
        question: 'What is the identity map pattern?',
        a: 'A security pattern for identity management',
        b: 'A caching pattern',
        c: 'A pattern that ensures each object loaded from database only once',
        d: 'A pattern maintaining in-memory object registry',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"]
    },
    {
        question: 'What is the purpose of database checkpoints?',
        a: 'To permanently save progress in operations',
        b: 'To flush data',
        c: 'To write dirty pages to disk and mark recovery point',
        d: 'To persist uncommitted changes periodically',
        mmr: 175,
        tags: ["Database & Data Persistence"]
    },
    {
        question: 'What is the difference between fan-out and fan-in messaging patterns?',
        a: 'Fan-out messaging is always faster than fan-in',
        b: 'Fan-in deprecated',
        c: 'Fan-out broadcasts to multiple consumers, fan-in aggregates from multiple sources',
        d: 'Fan-out distributes messages, fan-in collects responses',
        mmr: 175,
        tags: ["Distributed Systems & Microservices", "Architecture & Design Patterns"]
    },
    {
        question: 'What is the data mapper pattern?',
        a: 'A visualization pattern for data display',
        b: 'A persistence pattern',
        c: 'A pattern that moves data between objects and database',
        d: 'A pattern translating between domain and persistence',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"]
    },
    {
        question: 'What is the purpose of database row-level security?',
        a: 'To encrypt individual rows in tables',
        b: 'To restrict access',
        c: 'To control which rows users can access',
        d: 'To filter rows based on user policies',
        mmr: 175,
        tags: ["Database & Data Persistence"]
    },
    {
        question: 'What is the difference between blue-green and canary deployments?',
        a: 'Blue-green deployment is newer than canary',
        b: 'Canary faster',
        c: 'Blue-green switches completely, canary gradually rolls out',
        d: 'Blue-green instant cutover, canary percentage-based rollout',
        mmr: 175,
        tags: ["DevOps & Infrastructure"]
    },
    {
        question: 'What is the extension object pattern?',
        a: 'A plugin pattern for browser extensions',
        b: 'An extensibility pattern',
        c: 'A pattern that adds functionality without modifying original class',
        d: 'A pattern attaching new behavior dynamically',
        mmr: 175,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database query hints?',
        a: 'To permanently help developers write queries',
        b: 'To guide optimizer',
        c: 'To influence query optimizer decisions',
        d: 'To override default optimization strategies',
        mmr: 175,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between async/await and callbacks?',
        a: 'Async/await is slower than callback functions',
        b: 'Callbacks newer',
        c: 'Async/await provides cleaner syntax and better error handling',
        d: 'Async/await avoids callback hell with synchronous-looking code',
        mmr: 165,
        tags: ["Concurrency & Async Programming"]
    },
    {
        question: 'What is the marker interface pattern?',
        a: 'A highlighting pattern for user interfaces',
        b: 'A metadata pattern',
        c: 'An interface with no methods used to mark classes',
        d: 'An interface providing type metadata without behavior',
        mmr: 170,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database connection retry logic?',
        a: 'To repeatedly test connection performance',
        b: 'To improve reliability',
        c: 'To handle transient failures and improve reliability',
        d: 'To recover from network glitches automatically',
        mmr: 165,
        tags: ["Database & Data Persistence", "DevOps & Infrastructure"]
    },
    {
        question: 'What is the difference between graceful shutdown and forced shutdown?',
        a: 'Graceful shutdown is always faster than forced',
        b: 'Forced safer',
        c: 'Graceful completes pending work, forced terminates immediately',
        d: 'Graceful drains connections, forced kills processes',
        mmr: 170,
        tags: ["DevOps & Infrastructure"]
    },
    {
        question: 'What is the blackboard pattern?',
        a: 'A teaching pattern for classrooms',
        b: 'A collaboration pattern',
        c: 'A pattern where multiple systems work on shared data structure',
        d: 'A pattern enabling knowledge sources to solve problems cooperatively',
        mmr: 180,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database statement timeout?',
        a: 'To permanently save execution time',
        b: 'To prevent blocking',
        c: 'To prevent long-running queries from blocking resources',
        d: 'To cancel queries exceeding time limit',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between application-level and database-level caching?',
        a: 'Application caching is always faster than database',
        b: 'Database newer',
        c: 'Application caching is in app memory, database caching is in DBMS',
        d: 'Application layer caches results, database layer caches pages',
        mmr: 170,
        tags: ["Performance & Optimization", "Architecture & Design Patterns"]
    },
    {
        question: 'What is the thread-specific storage pattern?',
        a: 'A memory pattern for storage management',
        b: 'A thread pattern',
        c: 'A pattern that provides separate storage for each thread',
        d: 'A pattern enabling thread-local variables',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Concurrency & Async Programming"]
    },
    {
        question: 'What is the purpose of database autovacuum?',
        a: 'To automatically delete all data permanently',
        b: 'To maintain health',
        c: 'To automatically reclaim storage and update statistics',
        d: 'To prevent bloat through automated maintenance',
        mmr: 170,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the difference between N+1 query problem and batch loading?',
        a: 'N+1 query problem is optimized solution',
        b: 'Batch deprecated',
        c: 'N+1 causes multiple queries, batch loading fetches data efficiently',
        d: 'N+1 generates queries per item, batch loads in single query',
        mmr: 175,
        tags: ["Database & Data Persistence", "Performance & Optimization"]
    },
    {
        question: 'What is the pipes and filters pattern?',
        a: 'A plumbing pattern for infrastructure',
        b: 'A data pattern',
        c: 'A pattern that processes data through series of processing steps',
        d: 'A pattern chaining transformations sequentially',
        mmr: 175,
        tags: ["Architecture & Design Patterns"]
    },
    {
        question: 'What is the purpose of database write concern?',
        a: 'To worry about write operation safety',
        b: 'To configure durability',
        c: 'To specify acknowledgment level for write operations',
        d: 'To define replication guarantee for writes',
        mmr: 175,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"]
    },
    {
        question: 'What is the difference between optimistic concurrency and version stamps?',
        a: 'Optimistic concurrency is newer than version stamps',
        b: 'Version stamps deprecated',
        c: 'Version stamps are a technique to implement optimistic concurrency',
        d: 'Version stamps detect conflicts, optimistic concurrency is strategy',
        mmr: 180,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"]
    },
    {
        question: 'What is the balking pattern?',
        a: 'An error pattern for exception handling',
        b: 'A guard pattern',
        c: 'A pattern that prevents operation if object is in inappropriate state',
        d: 'A pattern refusing execution when preconditions fail',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Concurrency & Async Programming"]
    },
    {
        question: 'What is the purpose of database read concern?',
        a: 'To worry about read operation safety',
        b: 'To configure consistency',
        c: 'To specify consistency level for read operations',
        d: 'To define data freshness requirements',
        mmr: 175,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"]
    },
    {
        question: 'What is the difference between pessimistic offline lock and optimistic offline lock?',
        a: 'Pessimistic offline lock is newer technology',
        b: 'Optimistic faster',
        c: 'Pessimistic locks immediately, optimistic checks at save',
        d: 'Pessimistic prevents edits, optimistic validates on commit',
        mmr: 185,
        tags: ["Architecture & Design Patterns", "Distributed Systems & Microservices", "Concurrency & Async Programming"]
    },
    {
        question: 'What is the scheduler pattern?',
        a: 'A calendar pattern for planning events',
        b: 'An execution pattern',
        c: 'A pattern that controls when operations execute',
        d: 'A pattern managing task execution timing',
        mmr: 170,
        tags: ["Architecture & Design Patterns", "Concurrency & Async Programming"]
    },
    {
        question: 'What is the purpose of database coarse-grained locks?',
        a: 'To lock roughly and imprecisely',
        b: 'To simplify locking',
        c: 'To lock larger portions of data for simplicity',
        d: 'To reduce overhead with fewer locks',
        mmr: 175,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"]
    },
    {
        question: 'What is the difference between implicit and explicit locking?',
        a: 'Implicit locking is manual by developers',
        b: 'Explicit automatic',
        c: 'Implicit is automatic by system, explicit is manual by developer',
        d: 'Implicit uses database defaults, explicit requires code',
        mmr: 170,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"]
    }
];
exports.default = midLevelDevQuestions;
