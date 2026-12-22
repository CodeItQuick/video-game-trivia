"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midLevelDeveloperQuestions = [
    {
        setup: 'Your team is choosing a datastore and someone asks what actually separates the two families.',
        question: 'What is the main difference between SQL and NoSQL databases?',
        a: 'SQL scales horizontally while NoSQL scales only vertically',
        b: 'NoSQL replaced SQL because relational joins proved too slow',
        c: 'SQL enforces a defined schema; NoSQL stores flexible structures',
        e: 'SQL can model only tabular data, never documents or graphs',
        mmr: 150,
        tags: ["Database & Data Persistence"],
        explanation: 'The dividing line is where the shape of the data is enforced: a relational engine rejects rows that ' +
            'do not fit the declared schema, while document and key-value stores accept whatever you write and leave the ' +
            'shape to the application. Everything else people cite follows from that or is simply untrue. Modern NoSQL ' +
            'engines do offer transactions, and relational engines scale horizontally, so the scaling and atomicity ' +
            'answers describe a decade-old picture rather than the current one.'
    },
    {
        setup: 'A reviewer asks why your class takes its collaborators as constructor arguments rather than creating them.',
        question: 'What is the purpose of dependency injection?',
        a: 'To resolve dependencies faster by caching them at startup',
        b: 'To let a container decide which concrete class the app uses',
        c: 'To supply collaborators from outside, so they can be substituted',
        e: 'To guarantee every dependency is constructed exactly once',
        mmr: 160,
        tags: ["Architecture & Design Patterns", "Testing & Quality Assurance"],
        explanation: 'The mechanism is that the class stops choosing its own collaborators, so whoever constructs it can ' +
            'pass a real one, a fake one, or a different implementation. Easier testing is the benefit most ' +
            'people name and it is a consequence rather than the definition. A container is one way to do the ' +
            'supplying and is not required: passing an argument is dependency injection.'
    },
    {
        setup: 'A colleague quotes SOLID in review and you want to be sure you agree on the first letter.',
        question: 'What does the SOLID principle "S" stand for?',
        a: 'Separation of Concerns, keeping layers independent of each other',
        b: 'Stable Dependencies, pointing dependencies toward things that change least',
        c: 'Single Responsibility, meaning one reason for a unit to change',
        e: 'Substitution, so a subtype works wherever its base type does',
        mmr: 155,
        tags: ["Architecture & Design Patterns"],
        explanation: 'One reason to change is the original formulation and it is sharper than the popular paraphrase, ' +
            'doing one job, because reasons to change are about who asks for the change rather than about how ' +
            'many things the code does. The paraphrase collapses as soon as you try to say how big a job is. ' +
            'Separation of Concerns is a related idea but not one of the five letters, and Substitution is the L.'
    },
    {
        setup: 'A ticket asks you to add authorization to an endpoint that already checks a login.',
        question: 'What is the difference between authentication and authorization?',
        a: 'Authentication covers humans, authorization covers service accounts',
        b: 'Authorization runs first and authentication confirms it afterwards',
        c: 'Authentication establishes who you are; authorization what you may do',
        e: 'Authentication is handled by the app, authorization by the network',
        mmr: 145,
        tags: ["API Design & Communication"],
        explanation: 'Identity first, then permission, and the order matters because you cannot decide what somebody may ' +
            'do until you know who they are. The confusion worth avoiding is treating a successful login as ' +
            'permission to reach everything, which is how endpoints end up protected by authentication alone.'
    },
    {
        setup: 'A function you return from another function still reads a variable that went out of scope.',
        question: 'What is a closure in JavaScript?',
        a: 'A function that has been frozen so its body cannot change',
        b: 'A function that runs immediately and discards its own scope',
        c: 'A function that keeps access to its outer scope after that returns',
        e: 'A block that seals its variables away from any outer function',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The outer function has returned and its variables are still reachable, because the inner function ' +
            'holds a live reference to that scope rather than a copy of the values. That distinction is what ' +
            'makes closures useful for state and what makes them a common source of surprise in loops. Outside ' +
            'code cannot reach those variables directly, but that privacy is a result of the closure and not what ' +
            'it is.'
    },
    {
        setup: 'A teammate calls a container a lightweight virtual machine and you are asked what it really provides.',
        question: 'What is the purpose of Docker containers?',
        a: 'To persist application data independently of the host filesystem',
        b: 'To emulate a full guest operating system on shared hardware',
        c: 'To package an app with its dependencies so it runs identically',
        e: 'To virtualise hardware so several kernels can share one machine',
        mmr: 170,
        tags: ["DevOps & Infrastructure"],
        explanation: 'The value is that the environment ships with the code, so the thing you tested is the thing that ' +
            'runs. What it does not carry is its own operating system: containers share the host kernel, which is ' +
            'the whole difference from a virtual machine and the reason they start so quickly.'
    },
    {
        setup: 'An architect cites CAP to justify a design and you want to state it precisely.',
        question: 'What is the CAP theorem in distributed systems?',
        a: 'A system can achieve consistency, availability and partition tolerance together',
        b: 'Consistency and availability are the same guarantee under different names',
        c: 'Under a partition you must choose between consistency and availability',
        e: 'Partition tolerance is optional for any system inside one datacentre',
        mmr: 180,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'The theorem is conditional: the trade appears only while the network is partitioned, and the rest of ' +
            'the time a system can be both consistent and available. During a partition, a node that cannot reach ' +
            'its peers must either answer with possibly stale data or refuse to answer. The famous phrasing, pick ' +
            'any two, implies a permanent three-way choice and invites teams to describe themselves as AP or CP ' +
            'as though partitions were always happening. Partition tolerance is not really optional either: ' +
            'networks fail inside datacentres too.'
    },
    {
        setup: 'You are designing an endpoint that updates part of a record and must choose a method.',
        question: 'What is the difference between PUT and PATCH HTTP methods?',
        a: 'PUT is cacheable by intermediaries whereas PATCH never is',
        b: 'PATCH transfers less data, so it is the faster of the two',
        c: 'PUT replaces the whole resource; PATCH applies a partial update',
        e: 'PATCH is safe and repeatable, whereas PUT changes state each time',
        mmr: 150,
        tags: ["API Design & Communication"],
        explanation: 'PUT means here is the resource, use this, so any field you omit is being set to absent. PATCH ' +
            'describes a change to apply. The property people get backwards is idempotence: PUT is idempotent ' +
            'because sending it twice leaves the same state, while a PATCH that increments a counter is not. A ' +
            'PATCH body is often smaller, but that is a side effect and not the difference to choose by.'
    },
    {
        setup: 'A pure function in a hot path is called repeatedly with the same handful of arguments.',
        question: 'What is memoization in programming?',
        a: 'Writing notes in code so future readers understand the intent',
        b: 'Keeping a value in memory rather than reading it from disk',
        c: 'Caching a function\'s result per input to avoid recomputing it',
        e: 'Reserving memory up front so allocation never blocks later',
        mmr: 165,
        tags: ["Performance & Optimization"],
        explanation: 'The result is keyed by the arguments, which is what separates memoization from caching in general, ' +
            'such as keeping a value in memory rather than on disk. It is also what makes it safe only for ' +
            'functions whose output depends on nothing else. That is where the bugs come from: memoizing a ' +
            'function that reads a clock or a database returns yesterday\'s answer forever.'
    },
    {
        setup: 'Traffic has grown past what one application server can handle and you add a second.',
        question: 'What is the purpose of a load balancer?',
        a: 'To compress responses so each server transmits less data',
        b: 'To queue requests until a server has spare capacity for them',
        c: 'To spread incoming traffic across several servers behind it',
        e: 'To distribute queries evenly across the database replicas',
        mmr: 160,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"],
        explanation: 'Spreading the traffic is the job: each server then handles only a share of the requests, so the ' +
            'second one adds capacity. The part that makes it useful in practice is the health check: a balancer ' +
            'that keeps sending requests to a failing instance has turned one broken server into a fraction of ' +
            'all requests failing. Some balancers can queue requests briefly, but that is an extra and not the ' +
            'purpose. Database replicas are balanced too, by a different component in front of them.'
    },
    {
        setup: 'You have several independent async calls and must decide how to combine them.',
        question: 'What is the difference between Promise.all() and Promise.race()?',
        a: 'Promise.all() runs sequentially while Promise.race() runs in parallel',
        b: 'Promise.race() returns every result but orders them by completion',
        c: 'all() waits for every promise; race() settles on the first',
        e: 'Promise.race() rejects unless all of its inputs eventually resolve',
        mmr: 170,
        tags: ["Concurrency & Async Programming"],
        explanation: 'Both start every promise immediately; the difference is only what they wait for. The detail that ' +
            'catches people is that race settles on the first to finish whether it resolved or rejected, and that all ' +
            'rejects as soon as any one input rejects, which is the opposite of short-circuiting on success. Neither ' +
            'cancels the promises still running.'
    },
    {
        setup: 'A query that scans a large table is slow and someone suggests adding an index.',
        question: 'What is the purpose of indexing in databases?',
        a: 'To keep a running count of the rows held in each table',
        b: 'To store the table again in a second sorted physical order',
        c: 'To add a structure that lets the engine find rows without scanning',
        e: 'To compress table data so that it occupies fewer pages',
        mmr: 155,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'An index is a separate structure the engine can walk to reach the rows it wants, rather than reading ' +
            'everything and discarding most of it. It normally holds the indexed columns and a way to find each ' +
            'row, not a second copy of the table. Every write must also update it, which matters when you have to ' +
            'decide which columns to cover.'
    },
    {
        setup: 'Several parts of the UI need to update when one object changes, and you want them decoupled from it.',
        question: 'What is the Observer pattern?',
        a: 'A pattern that polls an object at intervals to detect changes',
        b: 'A pattern that logs every method call for later inspection',
        c: 'A subject notifies its registered dependents whenever its state changes',
        e: 'A pattern that records state changes so they can be replayed',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The subject holds the list of dependents and pushes to them, so the observers know about the ' +
            'subject and the subject knows nothing about what they do. Polling is the alternative the pattern replaces, ' +
            'and it is the tempting wrong answer because it produces the same visible behaviour at a cost. A central ' +
            'broker between services is the same idea at a different scale and a different pattern.'
    },
    {
        setup: 'You need to keep a small piece of data in the browser and are choosing where to put it.',
        question: 'What is the difference between cookies and localStorage?',
        a: 'Cookies are read synchronously while localStorage requires a callback',
        b: 'localStorage is shared across origins whereas cookies are scoped to one',
        c: 'Cookies travel with every matching request; localStorage stays in the browser',
        e: 'localStorage has no size limit, unlike the four-kilobyte cookie cap',
        mmr: 150,
        tags: ["API Design & Communication"],
        explanation: 'Automatic transmission is the property that decides the choice: anything in a cookie is added to ' +
            'every matching request whether you need it there or not, which costs bandwidth and is exactly what ' +
            'you want for a session identifier. localStorage holds more than a cookie, but browsers still cap it, ' +
            'usually at around five megabytes.'
    },
    {
        setup: 'A bug appears only under load, and two requests read then write the same row.',
        question: 'What is a race condition?',
        a: 'When a process consumes CPU faster than the scheduler can allocate',
        b: 'When two requests arrive so close together that one is dropped',
        c: 'When the result depends on the timing of concurrent access to shared state',
        e: 'When one thread is starved because another holds a lock too long',
        mmr: 175,
        tags: ["Concurrency & Async Programming"],
        explanation: 'Two ingredients are needed: shared state, and no ordering guarantee over the access to it. Remove ' +
            'either and the race disappears, which is why the two fixes are locking and not sharing. No request ' +
            'is dropped here: both run, and one write can overwrite the other. Starvation is a different failure: ' +
            'there the access is controlled and someone never gets a turn.'
    },
    {
        setup: 'Every route in your service needs the same logging and authentication work done around it.',
        question: 'What is the purpose of middleware in web frameworks?',
        a: 'To sit between the application and its database connections',
        b: 'To translate between the protocols two different services speak',
        c: 'To process a request before and after the route handler',
        e: 'To handle authentication, which is the one concern it addresses',
        mmr: 160,
        tags: ["Architecture & Design Patterns", "API Design & Communication"],
        explanation: 'Middleware wraps the handler, so it sees the request on the way in and the response on the way out, ' +
            'and that both-sides property is what lets one function time a request or catch its errors. ' +
            'Authentication and compression are things middleware commonly does rather than what it is.'
    },
    {
        setup: 'You are designing a type that several classes will share and must choose the mechanism.',
        question: 'What is the difference between abstract classes and interfaces?',
        a: 'An abstract class can be instantiated directly whereas an interface cannot',
        b: 'Interfaces may declare fields and constructors, abstract classes may not',
        c: 'An abstract class can carry implementation; an interface states a contract',
        e: 'An abstract class may hold state, which interfaces traditionally cannot',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The abstract class can give you working code to inherit and charges for it with a single-inheritance ' +
            'slot; the interface promises only a shape and costs nothing structurally. Both near answers are true and ' +
            'narrower, since holding state is one consequence of carrying implementation. Newer languages have blurred ' +
            'this with default methods on interfaces, which is worth knowing before quoting the distinction as absolute.'
    },
    {
        setup: 'Two threads stop making progress and neither has crashed or thrown anything.',
        question: 'What is a deadlock in concurrent programming?',
        a: 'When a thread crashes and leaves its lock permanently held',
        b: 'When a process is repeatedly denied a resource it keeps requesting',
        c: 'When processes each hold a resource the other needs and neither proceeds',
        e: 'When threads run so slowly that the system appears to have stopped',
        mmr: 180,
        tags: ["Concurrency & Async Programming"],
        explanation: 'Each participant is waiting for something another participant holds, so the cycle can never break on ' +
            'its own. A process that is repeatedly denied a resource is starved instead: the others still make ' +
            'progress. The practical consequence is the standard prevention: acquire locks in a globally ' +
            'consistent order, and a cycle becomes impossible to form.'
    },
    {
        setup: 'Profiling shows a large share of request time spent opening database connections.',
        question: 'What is the purpose of connection pooling?',
        a: 'To group user sessions so they share one authenticated identity',
        b: 'To spread queries evenly across the available database replicas',
        c: 'To reuse open connections instead of paying setup cost per query',
        e: 'To encrypt the channel between the application and its database',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'Opening a connection costs a handshake and often authentication, and doing it per query can waste a ' +
            'large share of the request. Spreading queries across replicas is load balancing, which is a separate ' +
            'job. A pool also bounds concurrency as a side effect, which is why an undersized pool shows up as ' +
            'queuing that looks like a slow database rather than a slow application.'
    },
    {
        setup: 'Capacity is running out and you must decide between a bigger machine and more machines.',
        question: 'What is the difference between horizontal and vertical scaling?',
        a: 'Horizontal scaling works out cheaper than vertical at every size',
        b: 'Vertical scaling distributes load while horizontal concentrates it',
        c: 'Horizontal adds more machines; vertical makes one machine bigger',
        e: 'Vertical scaling means adding read replicas behind the primary',
        mmr: 160,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"],
        explanation: 'Out versus up, and the real difference is what each demands of the software: vertical needs nothing ' +
            'and runs into a hardware ceiling, horizontal goes much further and requires the application to ' +
            'tolerate many instances. That is why stateless design and horizontal scaling are usually discussed ' +
            'together. Cost does not favour one uniformly, which makes the claim that horizontal is cheaper at ' +
            'every size the confident wrong one.'
    },
    {
        setup: 'A search box fires a request on every keystroke and your API is being hammered.',
        question: 'What is the purpose of debouncing in JavaScript?',
        a: 'To retry a failed handler until it eventually completes successfully',
        b: 'To guarantee a function runs at most once per fixed interval',
        c: 'To delay a call until the triggering activity has stopped',
        e: 'To release memory held by handlers that fired too frequently',
        mmr: 170,
        tags: ["Performance & Optimization"],
        explanation: 'Debouncing waits for quiet: the timer restarts on every event, so nothing fires until the user ' +
            'stops typing. Throttling is the other answer on the list, running at most once per interval, and the two ' +
            'get used interchangeably in conversation. Pick by what you want: debounce for a final value, throttle for ' +
            'regular updates during a continuous action such as scrolling.'
    },
    {
        setup: 'Six services have each hand-rolled retries, timeouts and mutual TLS in their own code.',
        question: 'What is a service mesh in microservices architecture?',
        a: 'A shared database that every microservice reads from and writes to',
        b: 'A registry where services look up each other\'s network addresses',
        c: 'An infrastructure layer handling service-to-service traffic outside the application',
        e: 'A dashboard aggregating health and latency data across the services',
        mmr: 185,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"],
        explanation: 'The point is that retries, transport security and tracing move out of application code, so the ' +
            'behaviour is consistent and changing it does not mean redeploying every service. A sidecar proxy per ' +
            'service is the usual implementation, which is how most meshes do it rather than what a mesh is. ' +
            'Service discovery and dashboards are pieces a mesh typically includes.'
    },
    {
        setup: 'Two users edit the same record and you must decide how the conflict is handled.',
        question: 'What is the difference between optimistic and pessimistic locking?',
        a: 'Optimistic locking uses row locks while pessimistic uses table locks',
        b: 'Pessimistic locking detects conflicts after the transaction commits',
        c: 'Optimistic detects conflict at commit; pessimistic prevents it by locking',
        e: 'Pessimistic locking applies to databases and never to in-memory state',
        mmr: 175,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'Optimistic locking takes no lock while the user edits: it reads a version, and refuses the write if ' +
            'the version moved underneath it. That is why it needs a retry path and why it wins when conflicts ' +
            'are rare. Pessimistic locking takes its lock before the change, so the second user waits and there ' +
            'is no conflict left to detect after the commit.'
    },
    {
        setup: 'You want one public entry point in front of several internal services.',
        question: 'What is the purpose of a reverse proxy?',
        a: 'To let internal clients reach the internet through one exit point',
        b: 'To rewrite responses so the client cannot tell which server replied',
        c: 'To sit in front of servers and forward client requests to them',
        e: 'To terminate TLS, which is the only role it usefully performs',
        mmr: 165,
        tags: ["DevOps & Infrastructure", "Distributed Systems & Microservices"],
        explanation: 'Reverse is the operative word: a forward proxy acts for the client reaching out, a reverse proxy ' +
            'acts for the servers being reached. Once it is there it can also terminate TLS, cache, route by path ' +
            'and balance load, which is why those often get given as the definition.'
    },
    {
        setup: 'A configuration object is needed in many places and someone proposes a Singleton.',
        question: 'What is the Singleton pattern?',
        a: 'A pattern for classes that expose exactly one public method',
        b: 'A pattern creating a fresh instance each time one is requested',
        c: 'A pattern restricting a class to one instance with global access',
        e: 'A pattern giving each thread its own private instance to use',
        mmr: 160,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Two properties, and the second is the one that causes trouble: global access means any code can ' +
            'reach it, so dependencies stop appearing in constructors and tests cannot easily substitute it. The ' +
            'single instance is the harmless part, and one instance per thread would already break it. If you ' +
            'need exactly one instance, constructing it once and injecting it gets you that without the global ' +
            'reach.'
    },
    {
        setup: 'A write succeeds on one replica and a read against another still returns the old value.',
        question: 'What is eventual consistency in distributed systems?',
        a: 'Every node reflects a write the instant that write is acknowledged',
        b: 'Reads return the latest value provided they go to the primary',
        c: 'Replicas converge on the same value once updates stop arriving',
        e: 'Consistency is abandoned entirely in favour of availability',
        mmr: 180,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'The guarantee is convergence given a pause in writes, which is weaker than it first sounds: on a ' +
            'system that never stops being written to, there is no moment at which every replica is guaranteed to ' +
            'agree. Sending reads to a primary can return current data, but that is a separate routing choice and ' +
            'not what this model promises. What the model does not do is abandon consistency, and designing as ' +
            'though it did produces bugs the model would have let you avoid.'
    },
    {
        setup: 'Users far from your datacentre report that images and scripts load slowly.',
        question: 'What is the purpose of a Content Delivery Network (CDN)?',
        a: 'To replicate the database across several geographic regions',
        b: 'To route each user to whichever origin server is least busy',
        c: 'To serve content from edge locations near the requesting user',
        e: 'To compress and resize images automatically before delivery',
        mmr: 155,
        tags: ["Performance & Optimization", "DevOps & Infrastructure"],
        explanation: 'Distance costs time that no amount of server capacity recovers, so the fix is to put a copy closer ' +
            'to the user. Routing each user to the least busy origin shares the load, but the content still ' +
            'travels the full distance. The limit worth knowing is that this helps content that can be shared ' +
            'between users, and personalised responses either miss the cache or need care to avoid serving one ' +
            'user another user\'s page.'
    },
    {
        setup: 'You are told a service must be stateless before it can run behind an autoscaler.',
        question: 'What is the difference between stateful and stateless applications?',
        a: 'Stateful instances can be added and removed more freely',
        b: 'Stateless services keep their state in memory rather than on disk',
        c: 'Stateful keeps client context between requests; stateless keeps none',
        e: 'Stateless applications cannot be scaled out across many instances',
        mmr: 165,
        tags: ["Architecture & Design Patterns", "Distributed Systems & Microservices"],
        explanation: 'Stateless does not mean there is no state, it means the instance does not hold it, on disk or in ' +
            'memory, so any instance can serve any request and losing one costs nothing. The state moved to a ' +
            'database or a cache. That relocation is the part that makes autoscaling and rolling deploys safe.'
    },
    {
        setup: 'A caller needs one of several concrete implementations and you want it not to name them.',
        question: 'What is the Factory pattern?',
        a: 'A pattern that pools objects so instances can be reused',
        b: 'A pattern that guarantees one shared instance for the whole process',
        c: 'A pattern creating objects without the caller naming the concrete class',
        e: 'A pattern that builds a complex object one step at a time',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The caller asks for a thing that satisfies an interface and never mentions which implementation, so ' +
            'adding a new one does not change the calling code. Building an object step by step is the Builder, ' +
            'which is the pattern most often confused with this one.'
    },
    {
        setup: 'One service must trigger work in another and should not wait for it to finish.',
        question: 'What is the purpose of message queues?',
        a: 'To order database queries so the engine executes them efficiently',
        b: 'To retry failed requests until the receiving service accepts them',
        c: 'To let services communicate asynchronously without waiting on each other',
        e: 'To keep a permanent, searchable record of application logs',
        mmr: 175,
        tags: ["Distributed Systems & Microservices", "Concurrency & Async Programming"],
        explanation: 'The sender finishes when the message is accepted, so the receiver can be slow, restarting or briefly ' +
            'absent without the sender failing. Many queues also redeliver a failed message, but that is a ' +
            'feature and not the purpose. What you buy in exchange is that the work now happens later and ' +
            'possibly more than once, so consumers have to tolerate duplicates.'
    },
    {
        setup: 'You are choosing between a signed token and a server-side session for your API.',
        question: 'What is the difference between authentication tokens and session cookies?',
        a: 'Tokens are stored server-side while cookies live in the browser',
        b: 'Cookies are encrypted by the browser whereas tokens travel in plain text',
        c: 'Tokens carry their own state; sessions need the server to remember',
        e: 'Cookies always expire sooner than a token of the same age',
        mmr: 170,
        tags: ["API Design & Communication"],
        explanation: 'A token carries its claims and a signature, so any instance can verify it without shared storage, ' +
            'which is what makes it convenient across services. The cost is the other side of the same property: ' +
            'revoking one before it expires means keeping a list somewhere, which reintroduces the state you avoided. ' +
            'So tokens are revocable with effort, rather than not revocable at all.'
    },
    {
        setup: 'A pricing routine needs to switch between several calculation rules at runtime.',
        question: 'What is the Strategy pattern?',
        a: 'A pattern for choosing which architecture a new project should use',
        b: 'A pattern that picks the fastest algorithm by measuring each one',
        c: 'A family of algorithms behind one interface, swappable at runtime',
        e: 'A pattern that sequences algorithms so each feeds the next',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'One interface, several implementations, chosen when the code runs rather than when it is written, ' +
            'which is what replaces a growing conditional with a lookup. The caller usually supplies the ' +
            'implementation; the pattern does not measure which one is fastest or feed one into the next. In a ' +
            'language with first-class functions the whole pattern is often just a function parameter.'
    },
    {
        setup: 'The same customer address is copied into three tables and they have started to disagree.',
        question: 'What is the purpose of database normalization?',
        a: 'To rescale numeric columns so they share a common range',
        b: 'To split large tables so each one fits inside a single page',
        c: 'To organise data so each fact lives in exactly one place',
        e: 'To reduce the number of joins a typical query has to perform',
        mmr: 160,
        tags: ["Database & Data Persistence"],
        explanation: 'One fact, one place, so an update cannot leave two copies disagreeing. Here, keep the address in one ' +
            'table and reference it from the others. Note the direction of the trade: normalising adds joins ' +
            'rather than removing them, and denormalising deliberately reintroduces duplication to avoid those ' +
            'joins, accepting the update problem in exchange.'
    },
    {
        setup: 'A payment provider needs to tell your system when a charge settles, and polling is wasteful.',
        question: 'What is a webhook?',
        a: 'An endpoint your application polls on a fixed schedule for updates',
        b: 'A long-lived connection the client holds open awaiting server messages',
        c: 'An HTTP callback the provider sends you on each event',
        e: 'A database trigger that fires an HTTP request on row changes',
        mmr: 155,
        tags: ["API Design & Communication"],
        explanation: 'The direction is inverted: you publish a URL and the provider calls you, so you learn about the ' +
            'event when it happens instead of asking repeatedly. No connection stays open between events. The ' +
            'consequences are that your endpoint must be publicly reachable, must verify the sender, and must ' +
            'tolerate the same event arriving twice.'
    },
    {
        setup: 'You copy an object, change a nested field on the copy, and the original changes too.',
        question: 'What is the difference between shallow copy and deep copy?',
        a: 'Shallow copy duplicates primitives while deep copy duplicates only references',
        b: 'A deep copy is produced automatically whenever an object is assigned',
        c: 'Shallow shares the nested objects; deep clones them all the way down',
        e: 'A deep copy uses more memory but is otherwise identical in behaviour',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'A shallow copy duplicates the outer object and copies the references inside it, so both objects ' +
            'point at the same nested values and a change through one is visible through the other. That is ' +
            'precisely the surprise in the scenario. A deep copy clones the nested objects too, so it behaves ' +
            'differently and does not only cost more memory: a change to the copy leaves the original alone.'
    },
    {
        setup: 'An order and its stock decrement must both happen, or neither.',
        question: 'What is the purpose of database transactions?',
        a: 'To record an audit trail of every change made to the data',
        b: 'To batch several statements so they travel in one round trip',
        c: 'To make a group of operations succeed or fail as one unit',
        e: 'To reduce the time a long-running query holds the connection',
        mmr: 170,
        tags: ["Database & Data Persistence"],
        explanation: 'All or nothing is the guarantee, and it is what stops a crash between two statements leaving an ' +
            'order with no stock decrement. Batching statements into one round trip is about speed and does not ' +
            'promise that. Atomicity is one of the four properties a transaction gives you, alongside ' +
            'consistency, isolation and durability. A transaction does not make a long query release its ' +
            'connection sooner, so keep the work inside it short.'
    },
    {
        setup: 'A third-party library exposes an interface your code cannot call directly.',
        question: 'What is the Adapter pattern?',
        a: 'A pattern that adds behaviour by wrapping an object of the same type',
        b: 'A pattern that gives a simplified front door to a complex subsystem',
        c: 'A pattern letting two incompatible interfaces work together via translation',
        e: 'A pattern that separates an abstraction from its implementation',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The adapter exists because two things that should fit do not, and it translates between them without ' +
            'either side changing. In the scenario, write a small class with the interface your code expects and ' +
            'let it call the library. It is worth separating from its neighbours: a Decorator keeps the same ' +
            'interface and adds behaviour, a Facade simplifies a subsystem, and a Proxy keeps the interface and ' +
            'controls access.'
    },
    {
        setup: 'A downstream service is timing out and every call to it now ties up one of your threads.',
        question: 'What is the purpose of circuit breakers in microservices?',
        a: 'To retry a failing call until the downstream service recovers',
        b: 'To cap how many requests each client may send in a window',
        c: 'To stop calling a failing dependency and contain the failure',
        e: 'To restart a service automatically once its health check fails',
        mmr: 185,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'After enough failures the breaker opens and calls fail immediately without touching the network, ' +
            'which protects you from exhausting threads and protects the struggling dependency from the load. It ' +
            'also gives the dependency room to recover, which retrying takes away. Failing fast is the effect; ' +
            'containing the failure is the purpose. Retrying is the behaviour a breaker exists to interrupt.'
    },
    {
        setup: 'You are storing user passwords and must choose how to protect them.',
        question: 'What is the difference between encryption and hashing?',
        a: 'Encryption needs a key whereas hashing needs a certificate',
        b: 'Hashing protects data in transit and encryption protects it at rest',
        c: 'Encryption can be reversed with the key; hashing cannot be reversed',
        e: 'Hashing is the stronger of the two and should be preferred',
        mmr: 160,
        tags: ["API Design & Communication"],
        explanation: 'Reversibility is the whole distinction, and it decides the use: you encrypt what you need to read ' +
            'back, and you hash what you only ever need to compare. Passwords fall in the second category, which is why ' +
            'the encryption answer is the dangerous one rather than merely wrong. Neither is stronger in general; they ' +
            'answer different questions.'
    },
    {
        setup: 'You want to add logging and caching around an existing object without touching its class.',
        question: 'What is the Decorator pattern?',
        a: 'A pattern for annotating classes with metadata the framework reads',
        b: 'A pattern that alters a class definition before it is instantiated',
        c: 'A wrapper sharing the interface, adding behaviour and delegating the rest',
        e: 'A pattern that hides a subsystem behind one simplified interface',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Sharing the interface is what makes decorators stackable: each one wraps the last and callers cannot ' +
            'tell how many are there. It also avoids subclassing. A Facade offers a new, simpler interface ' +
            'instead. Do not confuse the pattern with the language feature of the same name, which is annotation ' +
            'syntax and a different thing entirely.'
    },
    {
        setup: 'Your in-memory cache has reached its size limit and must make room for a new entry.',
        question: 'What is the purpose of caching strategies like LRU?',
        a: 'To decide how long an entry stays valid before it is refetched',
        b: 'To choose which of several caches a given key should live in',
        c: 'To decide which entry to discard once the cache is full',
        e: 'To compress cached values so more of them fit in memory',
        mmr: 175,
        tags: ["Performance & Optimization"],
        explanation: 'An eviction policy answers what to throw away, and least-recently-used bets that what you have ' +
            'not touched lately you will not touch soon. That is separate from expiry, which answers how long an entry ' +
            'stays correct, and the two get conflated because both remove entries. A cache needs both: a policy for ' +
            'space and a policy for staleness.'
    },
    {
        setup: 'You are configuring a replica and must decide whether writes wait for it.',
        question: 'What is the difference between synchronous and asynchronous replication?',
        a: 'Synchronous copies whole tables while asynchronous copies individual rows',
        b: 'Asynchronous replication guarantees the replica never falls behind',
        c: 'Synchronous confirms the write on the replica before acknowledging it',
        e: 'Asynchronous replication is the more reliable of the two options',
        mmr: 175,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"],
        explanation: 'Synchronous buys durability with latency: nothing is acknowledged until a second node has it, so ' +
            'losing the primary loses nothing, and every write pays the round trip. Asynchronous reverses both, ' +
            'so the replica can fall behind and it is not the more reliable choice. The consequence is the ' +
            'decision: how much recent data you can afford to lose.'
    },
    {
        setup: 'You need an undo feature, and each user action must be recorded so it can be reversed.',
        question: 'What is the Command pattern?',
        a: 'A pattern for parsing arguments passed on the command line',
        b: 'A pattern that separates read operations from write operations',
        c: 'A request wrapped as an object, storable and undoable',
        e: 'A pattern that hands work to the next handler in a chain',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Once an action is an object rather than a call, it can be stored, queued, logged and reversed, which ' +
            'is what makes undo and job queues fall out of the same idea. For undo, give each command a method ' +
            'that reverses it and keep the executed ones in a list. Separating reads from writes is CQRS, which ' +
            'is a related idea at architecture scale.'
    },
    {
        setup: 'One client is issuing thousands of requests a minute and degrading the service for others.',
        question: 'What is the purpose of rate limiting?',
        a: 'To cap the size of any single payload a client may upload',
        b: 'To slow every request equally so the server is never saturated',
        c: 'To bound how many requests a client may make per window',
        e: 'To block distributed attacks, which is the threat it exists for',
        mmr: 165,
        tags: ["API Design & Communication", "Performance & Optimization"],
        explanation: 'Per client and per window are both load-bearing: a global cap would punish everyone for one caller, ' +
            'and a cap with no time dimension is just a total. Here, limit the noisy client and the others keep ' +
            'their service. Rate limiting helps against abuse and is not primarily an attack defence, since a ' +
            'distributed attack arrives from many clients each staying under the limit.'
    },
    {
        setup: 'You are writing a unit test and need to stand in for a collaborator.',
        question: 'What is the difference between mocking and stubbing in testing?',
        a: 'A mock replaces a dependency while a stub replaces the unit itself',
        b: 'Stubs are written by hand whereas mocks are always generated',
        c: 'Mocks assert how they were called; stubs just return canned values',
        e: 'Stubs belong in unit tests and mocks in integration tests',
        mmr: 170,
        tags: ["Testing & Quality Assurance"],
        explanation: 'A stub answers questions so the code under test can run; a mock additionally has expectations and ' +
            'can fail the test on its own. Both replace a collaborator, never the unit itself, and both are ' +
            'common in unit tests. The practical consequence is coupling: a mock asserting an exact call sequence ' +
            'pins the implementation, so a refactor that changes nothing observable still breaks the test.'
    },
    {
        setup: 'Your domain code is full of query strings and you want the storage details out of it.',
        question: 'What is the Repository pattern?',
        a: 'A pattern for organising source files across version-controlled projects',
        b: 'A pattern that maps object fields onto database columns automatically',
        c: 'A collection-like abstraction sitting between the domain and its storage',
        e: 'A pool that hands out database connections to the domain layer',
        mmr: 165,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"],
        explanation: 'Collection-like is the useful half: the domain asks for objects as though from an in-memory ' +
            'collection, and where they come from is not its business. That shape is what keeps the interface ' +
            'from becoming a thin wrapper over SQL. Object-relational mapping and unit of work are neighbours a ' +
            'repository is often built on. Mapping fields onto columns is the mapper\'s job, not the repository\'s.'
    },
    {
        setup: 'A release must be reversible within seconds if anything goes wrong.',
        question: 'What is the purpose of Blue-Green deployment?',
        a: 'To split traffic between versions so each can be measured',
        b: 'To deploy to staging and production from the same pipeline run',
        c: 'To keep two identical environments and switch traffic between them',
        e: 'To expose a new release to a small share of real users',
        mmr: 175,
        tags: ["DevOps & Infrastructure"],
        explanation: 'Two complete environments, one live, and the release is a switch, so going back is another switch ' +
            'rather than a rebuild. Do not confuse it with canary releasing, which sends a slice of real traffic ' +
            'to the new version to measure it, or with A/B testing, which runs both to compare outcomes.'
    },
    {
        setup: 'Mobile clients complain that every screen needs three calls and returns fields they discard.',
        question: 'What is the difference between REST and GraphQL?',
        a: 'REST returns JSON whereas GraphQL returns its own binary format',
        b: 'GraphQL requires fewer round trips because it caches more aggressively',
        c: 'REST exposes fixed endpoints; GraphQL lets the client shape the response',
        e: 'GraphQL can only be served on top of a relational database',
        mmr: 170,
        tags: ["API Design & Communication"],
        explanation: 'The client describing what it wants is the difference, and it is what removes both the over-fetching ' +
            'and the multiple round trips in the scenario. The saved round trips come from asking for everything ' +
            'in one query, not from caching. What you give up is the easy caching that fixed URLs provide, and ' +
            'you take on the risk of a client requesting something expensive.'
    },
    {
        setup: 'You want to add access checks and lazy loading in front of an existing object.',
        question: 'What is the Proxy pattern?',
        a: 'A pattern that adapts one interface into a different expected one',
        b: 'A pattern that presents a simple face over a complex subsystem',
        c: 'A stand-in with the same interface that controls access to the real object',
        e: 'A wrapper that adds behaviour around the object it decorates',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Same interface, and the purpose is control: whether the call is allowed, whether the real object ' +
            'exists yet, whether the result can be served from elsewhere. That is what separates it from a Decorator, ' +
            'which also keeps the interface but exists to add behaviour. Lazy creation is one kind of proxy rather than ' +
            'the definition, which makes it a good distractor.'
    },
    {
        setup: 'One table has grown beyond what a single database server can hold or serve.',
        question: 'What is the purpose of database sharding?',
        a: 'To archive old rows into cheaper storage away from the main table',
        b: 'To keep a full copy of the data on each of several servers',
        c: 'To split rows across databases by key so each holds a subset',
        e: 'To compress table files so the database occupies less disk',
        mmr: 180,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"],
        explanation: 'Each shard holds a slice of the rows, so capacity grows with the number of shards, which replication ' +
            'cannot do because every replica holds everything. The cost is the shard key: queries that do not ' +
            'include it must ask every shard, and cross-shard joins and transactions become hard or unavailable.'
    },
    {
        setup: 'A client times out mid-request, retries, and you must ensure it is not charged twice.',
        question: 'What is idempotency in API design?',
        a: 'An endpoint that returns its response in a consistent schema',
        b: 'An endpoint that never changes any state on the server',
        c: 'An operation leaving the same state however often it runs',
        e: 'An operation guaranteed to complete within a fixed time budget',
        mmr: 175,
        tags: ["API Design & Communication"],
        explanation: 'One call or five leave the same state, which is what makes retrying safe when the client cannot tell ' +
            'whether the first attempt landed. A charge is not idempotent by itself, so send a key that every ' +
            'retry repeats and the server can recognise. Idempotent is not the same as read-only: a delete ' +
            'changes state and is idempotent, because deleting twice leaves the same result.'
    },
    {
        setup: 'A request may be handled by any of several processors and you do not want the caller choosing.',
        question: 'What is the Chain of Responsibility pattern?',
        a: 'A pattern assigning each module a single owner accountable for it',
        b: 'A pattern where each handler transforms output for the next one',
        c: 'A request passes along handlers until one of them handles it',
        e: 'A pattern that stores pending requests until a worker is free',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The chain stops at the first handler that takes the request, so the sender does not know which one ' +
            'will and handlers can be reordered or added freely. The stopping is the part that separates it from ' +
            'the Observer, where every listener is notified. A pipeline where each stage feeds the next is a ' +
            'different arrangement, since there nothing terminates early.'
    },
    {
        setup: 'Several reports repeat the same complex join and you want one definition of it.',
        question: 'What is the purpose of database views?',
        a: 'To render the schema graphically so relationships can be inspected',
        b: 'To store a physical copy of query results refreshed on a schedule',
        c: 'To expose a stored query as though it were a table',
        e: 'To take a consistent snapshot of tables for backup purposes',
        mmr: 160,
        tags: ["Database & Data Persistence"],
        explanation: 'A view is a saved query wearing the shape of a table, so it runs when queried and stores no rows of ' +
            'its own. Expect one definition for all the reports, not a faster join. A stored, refreshed copy is a ' +
            'materialised view, which is the genuinely different thing: it trades freshness for speed and does ' +
            'occupy disk.'
    },
    {
        setup: 'You are choosing a transport for a live video stream where late packets are useless.',
        question: 'What is the difference between TCP and UDP?',
        a: 'TCP carries binary payloads whereas UDP carries only text',
        b: 'UDP retransmits lost packets, but does so out of order',
        c: 'TCP is connection-oriented and reliable; UDP sends without guarantees',
        e: 'UDP encrypts its payload by default, which TCP leaves to the application',
        mmr: 165,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'TCP guarantees delivery and order and pays with handshakes, acknowledgements and head-of-line ' +
            'blocking; UDP guarantees nothing and is therefore fast and lossy. UDP does not retransmit lost ' +
            'packets at all, in order or out of it. For live media the guarantee is a liability: a retransmitted ' +
            'frame arrives after the moment it belonged to, so dropping it is the better outcome.'
    },
    {
        setup: 'Three report generators share the same overall sequence and differ only in two steps.',
        question: 'What is the Template Method pattern?',
        a: 'A pattern that renders documents by substituting values into placeholders',
        b: 'A pattern that generates concrete classes from a shared prototype',
        c: 'A base class fixes the algorithm skeleton; subclasses fill in steps',
        e: 'A pattern that defers instantiation of a product to its subclasses',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The parent owns the order and the child owns the steps, which is exactly the shape in the scenario. ' +
            'Letting subclasses decide which product to create is Factory Method, which is about creation and not ' +
            'about a sequence. Compare Strategy, which swaps the whole algorithm and uses composition: Template ' +
            'Method uses inheritance, so it is more rigid and cheaper when the sequence genuinely never varies.'
    },
    {
        setup: 'A team proposes moving business rules into the database so every client shares them.',
        question: 'What is the purpose of database stored procedures?',
        a: 'To keep a permanent archive of the statements the database ran',
        b: 'To cache the result of a query so repeat calls avoid recomputation',
        c: 'To run precompiled SQL on the server rather than from the client',
        e: 'To schedule maintenance jobs such as backups and index rebuilds',
        mmr: 165,
        tags: ["Database & Data Persistence"],
        explanation: 'Logic runs where the data is, so a batch of work costs one round trip instead of many, and every ' +
            'client gets the same rules. The procedure runs each time it is called, so it is not a cache of ' +
            'results. The costs are worth stating with the benefits: procedures are harder to version, test and ' +
            'review than application code, which is why the practice fell out of fashion rather than being ' +
            'disproved.'
    },
    {
        setup: 'You need one class to reuse behaviour from another and are choosing how to connect them.',
        question: 'What is the difference between composition and inheritance?',
        a: 'Composition is resolved at compile time and inheritance at runtime',
        b: 'Inheritance couples objects loosely, composition couples them tightly',
        c: 'Composition assembles behaviour from parts; inheritance derives it from a parent',
        e: 'Inheritance is the more flexible of the two under changing requirements',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Composition holds a reference and delegates, so what it uses can change at runtime and the coupling ' +
            'is to an interface. Inheritance fixes the relationship at compile time and exposes the parent\'s ' +
            'internals to the child. The has-a and is-a shorthand is the memorable version and does not say why ' +
            'composition is the more flexible of the two.'
    },
    {
        setup: 'An order object behaves differently when draft, paid or shipped, and the conditionals are spreading.',
        question: 'What is the State pattern?',
        a: 'A pattern that stores application state in one central immutable store',
        b: 'A pattern that snapshots an object so its state can be restored',
        c: 'An object delegates to a state object, so behaviour changes with state',
        e: 'A pattern giving each thread its own copy of the shared state',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Each state becomes an object holding the behaviour for that state, so the conditionals disappear ' +
            'into the type and adding a state means adding a class. Saving a snapshot to restore later is ' +
            'Memento, which does not change how the object behaves. Structurally State is nearly identical to ' +
            'Strategy, and the difference is who chooses: in State the object transitions itself, in Strategy the ' +
            'caller supplies the behaviour.'
    },
    {
        setup: 'You need to change a response shape that existing mobile clients already depend on.',
        question: 'What is the purpose of API versioning?',
        a: 'To record which clients called which endpoints over time',
        b: 'To let the server pick the newest implementation for every caller',
        c: 'To keep existing clients working while the API continues to change',
        e: 'To signal that certain endpoints are scheduled for removal',
        mmr: 160,
        tags: ["API Design & Communication"],
        explanation: 'You cannot make every client upgrade at once, especially a mobile one, so the old contract has to ' +
            'keep working while a new one exists. Signalling that an endpoint will be removed is deprecation, ' +
            'which is a separate step. The cost is that every version is code you maintain, which is why additive ' +
            'changes that need no new version are worth preferring where they are possible.'
    },
    {
        setup: 'A tester is writing cases without reading the implementation, and you are asked what that is called.',
        question: 'What is the difference between white-box and black-box testing?',
        a: 'White-box testing is automated whereas black-box testing is manual',
        b: 'Black-box testing runs before release and white-box afterwards',
        c: 'White-box tests against the internals; black-box tests only observable behaviour',
        e: 'White-box tests run faster because they skip the user interface',
        mmr: 165,
        tags: ["Testing & Quality Assurance"],
        explanation: 'The difference is what the test is allowed to know, not how it is run, so either can be automated or ' +
            'manual. The tester in the scenario is doing black-box testing. The trade is real: white-box can ' +
            'target specific branches and breaks when the internals change, while black-box survives refactoring ' +
            'and cannot tell you which path went untested.'
    },
    {
        setup: 'You must add several new operations across a fixed set of node types in a syntax tree.',
        question: 'What is the Visitor pattern?',
        a: 'A pattern for recording which users reached which parts of a system',
        b: 'A pattern giving a uniform way to walk a collection of elements',
        c: 'A pattern moving operations into a visitor, leaving classes untouched',
        e: 'A pattern that caches traversal results to avoid rewalking a structure',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Adding an operation means adding one visitor rather than editing every node class, which is exactly ' +
            'right when the set of types is stable and the set of operations keeps growing. The trade runs the ' +
            'other way too: adding a node type means touching every visitor, so the pattern is a poor fit where ' +
            'types change often. A uniform way to walk a collection is Iterator, which does not move operations ' +
            'out of the classes.'
    },
    {
        setup: 'Every update to an orders table must also write an audit row, whatever wrote the order.',
        question: 'What is the purpose of database triggers?',
        a: 'To start a maintenance task when the server reaches a load threshold',
        b: 'To reject a statement whose syntax the parser cannot understand',
        c: 'To run code automatically in response to inserts, updates or deletes',
        e: 'To take an automatic backup whenever a table is modified',
        mmr: 165,
        tags: ["Database & Data Persistence"],
        explanation: 'The trigger fires on the data change itself, so it cannot be bypassed by a client that forgets, ' +
            'which is the guarantee the scenario wants. It runs the code you wrote for that change, such as the ' +
            'audit row here, and it is not a backup. The reason to be careful is the same property: logic that ' +
            'runs invisibly does not appear in the application code anyone is reading when they try to explain ' +
            'what happened.'
    },
    {
        setup: 'You must decide where a draft form value lives so it survives a refresh but not a new tab.',
        question: 'What is the difference between cookies, sessionStorage, and localStorage?',
        a: 'Cookies are read asynchronously while the other two are synchronous',
        b: 'sessionStorage is shared between tabs and localStorage is not',
        c: 'Cookies go to the server, sessionStorage is per-tab, localStorage persists',
        e: 'sessionStorage offers considerably more capacity than localStorage does',
        mmr: 160,
        tags: ["API Design & Communication"],
        explanation: 'Three stores, three lifetimes: a cookie rides along with requests, sessionStorage is scoped to the ' +
            'one tab and dies with it, localStorage stays until something clears it. For the scenario, ' +
            'sessionStorage is the fit, because surviving a refresh and not leaking into a second tab is exactly ' +
            'its lifetime.'
    },
    {
        setup: 'Eight UI components each hold references to each other so they can stay in sync.',
        question: 'What is the Mediator pattern?',
        a: 'A pattern for arbitrating between two conflicting sources of truth',
        b: 'A pattern that queues messages until a consumer is ready for them',
        c: 'A pattern routing colleague interactions through one central object',
        e: 'A pattern broadcasting an event to every registered subscriber',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Every component knows the mediator and none knows the others, which turns a web of references into a ' +
            'star and is what makes the eight components in the scenario tractable. Broadcasting an event to ' +
            'every subscriber is Observer; a mediator decides which component must react. The risk to watch is ' +
            'that the mediator accumulates all the coordination logic and becomes the object nobody wants to ' +
            'open.'
    },
    {
        setup: 'A colleague argues containers and virtual machines are the same idea at different sizes.',
        question: 'What is the purpose of containerization vs virtualization?',
        a: 'Containers isolate at the hardware level, virtual machines at the process level',
        b: 'A virtual machine reuses the host kernel while a container ships its own',
        c: 'Containers share the host kernel; virtual machines each run a full OS',
        e: 'Virtual machines start faster because there is no image to unpack',
        mmr: 175,
        tags: ["DevOps & Infrastructure"],
        explanation: 'The shared kernel is the whole difference and everything else follows from it: containers start in ' +
            'milliseconds because there is no boot, and they isolate less strongly because the kernel is common ' +
            'ground. To say that containers isolate at the hardware level, or that a virtual machine reuses the ' +
            'host kernel, states the relationship backwards, which is the most common way this gets ' +
            'misremembered.'
    },
    {
        setup: 'A fetch from your web app to an API on another domain fails in the browser and succeeds from curl.',
        question: 'What is CORS and why is it important?',
        a: 'A server-side firewall rule deciding which addresses may connect',
        b: 'A header that encrypts requests travelling between two different origins',
        c: 'A browser rule naming which origins may read a server response',
        e: 'A policy governing which sites are permitted to set cookies',
        mmr: 165,
        tags: ["API Design & Communication"],
        explanation: 'The enforcement is in the browser, which is exactly why curl is unaffected, and what is blocked is ' +
            'your script reading the response rather than the request reaching the server. To say that CORS ' +
            'controls which origins may call is close and slightly wrong in a way that matters: for a simple ' +
            'request the call still happens. CORS is not a server firewall and is not authentication. The fix is ' +
            'a response header from the API that allows your origin.'
    },
    {
        setup: 'An editor needs an undo history and the object being edited should not expose its internals.',
        question: 'What is the Memento pattern?',
        a: 'A pattern that frees memory an object no longer needs',
        b: 'A pattern that records each change as an event to be replayed',
        c: 'An externally held snapshot of state for later restoration',
        e: 'A pattern that copies an object deeply whenever it is assigned',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The originator produces the snapshot and only it can read one back, so the caretaker holding the ' +
            'history never sees inside. That encapsulation is the point rather than the saving. For the editor, ' +
            'store a snapshot before each edit and restore the latest one on undo. Recording each change as a ' +
            'replayable event is event sourcing, which reaches the same goal by keeping the operations instead of ' +
            'the states.'
    },
    {
        setup: 'An orders table holds a customer id and you want the database to reject ids that do not exist.',
        question: 'What is the purpose of database foreign keys?',
        a: 'To mark which column should be encrypted at rest',
        b: 'To join two tables automatically whenever either one is queried',
        c: 'To ensure a referenced row exists before the reference is stored',
        e: 'To build an index on the referencing column for faster joins',
        mmr: 155,
        tags: ["Database & Data Persistence"],
        explanation: 'The constraint is checked on write, so an order pointing at a customer that never existed is ' +
            'rejected rather than discovered later by a report. The formal term for this guarantee is referential ' +
            'integrity. A foreign key does not create an index for you in every engine, and it does not make ' +
            'joins happen automatically. Check what your engine does before you rely on an index.'
    },
    {
        setup: 'A spec mentions both OAuth and JWT and a teammate treats them as alternatives.',
        question: 'What is the difference between OAuth and JWT?',
        a: 'OAuth is the token format and JWT is the protocol using it',
        b: 'JWT supersedes OAuth, which is no longer recommended for new work',
        c: 'OAuth is a delegated authorization framework; JWT is a token format',
        e: 'JWT covers authentication while OAuth covers authorization only',
        mmr: 175,
        tags: ["API Design & Communication"],
        explanation: 'They sit at different layers, so they are not alternatives at all: OAuth describes how one party ' +
            'grants another limited access, and JWT is one way to encode the token that results. An OAuth flow ' +
            'can issue opaque tokens instead, and a JWT can be used with no OAuth anywhere. A JWT can carry ' +
            'authorization claims too. Calling OAuth the token format is the usual slip.'
    },
    {
        setup: 'A feature needs users to write simple filter rules that your code then evaluates.',
        question: 'What is the Interpreter pattern?',
        a: 'A pattern for converting text between two natural languages',
        b: 'A pattern that compiles a grammar into a state machine ahead of time',
        c: 'A pattern making each grammar rule a class that evaluates itself',
        e: 'An optimisation that rewrites an expression tree before evaluating it',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Rules become classes and evaluation is a walk over the resulting tree, which is tidy for a small ' +
            'grammar and grows badly: one class per rule stops being pleasant somewhere around a real language. ' +
            'Nothing is compiled ahead of time: each rule object evaluates itself. A parser generator solves a ' +
            'neighbouring problem, turning grammar text into parsing code.'
    },
    {
        setup: 'A client exceeds its allowed request rate and you must decide what the API does next.',
        question: 'What is the purpose of API throttling?',
        a: 'To add artificial latency so clients cannot infer server load',
        b: 'To reject any request arriving while the server is above capacity',
        c: 'To slow or reject a client that exceeds its allotted request rate',
        e: 'To compress large responses so they consume less outbound bandwidth',
        mmr: 165,
        tags: ["API Design & Communication", "Performance & Optimization"],
        explanation: 'Throttling is what happens once the limit is hit, and the two responses are to delay or to reject, ' +
            'usually with a status telling the client when to try again. Fairness between clients is the goal the ' +
            'enforcement serves. Rejecting on server load is load shedding, which is a different trigger: ' +
            'capacity rather than an individual quota.'
    },
    {
        setup: 'Your suite is fast and green, and a bug appears where two components meet.',
        question: 'What is the difference between integration tests and unit tests?',
        a: 'Integration tests run faster because they exercise fewer code paths',
        b: 'Unit tests use real dependencies whereas integration tests use doubles',
        c: 'Unit tests exercise one unit alone; integration tests exercise them together',
        e: 'Integration tests are run against the production environment directly',
        mmr: 160,
        tags: ["Testing & Quality Assurance"],
        explanation: 'Isolation is the axis, and the scenario is what isolation costs: every unit can be correct while the ' +
            'seam between them is wrong, because no unit test ever exercised the seam. Add a test that runs the ' +
            'two components together. Doubles belong to unit tests and real dependencies to integration tests, ' +
            'not the other way round, which is worth spotting since doubles are the mechanism that produces the ' +
            'isolation.'
    },
    {
        setup: 'A document editor creates one object per character and memory is climbing.',
        question: 'What is the Flyweight pattern?',
        a: 'A pattern that keeps classes small so each has one responsibility',
        b: 'A pattern that defers creating an object until it is first used',
        c: 'A pattern sharing one copy of state across many objects',
        e: 'A pattern that evicts the least recently used objects under pressure',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"],
        explanation: 'State splits in two: the part shared by many instances, such as a glyph and its font, is held once, ' +
            'and the part unique to each, such as its position, is passed in or stored per instance. Deferring ' +
            'creation until first use is lazy initialisation, which still ends with a full object per character. ' +
            'The shared state has to be immutable, since one object mutating it would change every user of it at ' +
            'once.'
    },
    {
        setup: 'A query filtering on one column reads the whole table every time it runs.',
        question: 'What is the purpose of database indexes in WHERE clauses?',
        a: 'To decide the order in which the result rows are returned',
        b: 'To let the engine skip rows that the user lacks permission to see',
        c: 'To let the engine locate matching rows without scanning the table',
        e: 'To enforce that the filtered column contains no duplicate values',
        mmr: 160,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The index gives the engine a route to the matching rows, so cost tracks the number of matches rather ' +
            'than the size of the table. Ordering rows and enforcing uniqueness are separate jobs an index can ' +
            'do. Worth knowing when it will not help: wrapping the column in a function, leading wildcards, and ' +
            'filters matching most of the table all send the planner back to a scan.'
    },
    {
        setup: 'A team debates splitting a growing application into separately deployed services.',
        question: 'What is the difference between microservices and monolithic architecture?',
        a: 'Microservices share one deployable artefact split into modules',
        b: 'A monolith cannot be scaled horizontally the way services can',
        c: 'Microservices deploy independently; a monolith ships as one unit',
        e: 'Monoliths scale better because every call stays inside one process',
        mmr: 170,
        tags: ["Architecture & Design Patterns", "Distributed Systems & Microservices"],
        explanation: 'Independent deployment is the property that matters, since it is what lets teams release without ' +
            'coordinating and what forces every call between them to become a network call. Monoliths do scale ' +
            'horizontally: you run more copies of the whole unit behind a load balancer.'
    },
    {
        setup: 'You have three renderers and four output devices, and subclassing every pair is getting out of hand.',
        question: 'What is the Bridge pattern?',
        a: 'A pattern connecting two networks so traffic can cross between them',
        b: 'A pattern that lets an object stand in for another controlling access',
        c: 'A pattern letting abstraction and implementation vary in separate hierarchies',
        e: 'A pattern converting an existing interface into a different expected one',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Two hierarchies joined by composition turn a multiplying problem into an adding one: three plus four ' +
            'classes rather than twelve. That combinatorial relief is when to reach for it. The pattern is easily ' +
            'confused with Adapter, which converts an existing interface, and the difference is intent: Bridge is ' +
            'designed in, Adapter is retrofitted.'
    },
    {
        setup: 'A new service needs to reach the database and you are filling in its configuration.',
        question: 'What is the purpose of database connection strings?',
        a: 'To define the character encoding the database uses for text columns',
        b: 'To hold the SQL that runs each time a connection opens',
        c: 'To carry the host, credentials and database a client needs to connect',
        e: 'To encrypt the credentials so they are safe to keep in source control',
        mmr: 150,
        tags: ["Database & Data Persistence"],
        explanation: 'One string carries everything the driver needs: address, database, credentials and options. The ' +
            'credentials are the part with consequences. Nothing about the format encrypts anything, which is why ' +
            'a connection string in source control is a leaked password and belongs in the environment or a ' +
            'secret store.'
    },
    {
        setup: 'A product page can tolerate a slightly stale stock count and the checkout cannot.',
        question: 'What is eventual consistency vs strong consistency?',
        a: 'Strong consistency permits stale reads whereas eventual consistency does not',
        b: 'Eventual consistency applies to reads and strong consistency to writes',
        c: 'Strong returns the latest write always; eventual may return a stale value',
        e: 'Eventual consistency is the more reliable choice for financial data',
        mmr: 180,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'Strong costs coordination and latency on every read or write; eventual is cheap and available and ' +
            'may hand back a value that has been superseded. Financial data usually belongs on the strong side, ' +
            'because a stale balance is a wrong one. The useful move is the one in the scenario: choose per ' +
            'operation rather than per system, since most products contain both kinds of read.'
    },
    {
        setup: 'A file tree contains files and folders, and your code branches on which it is at every step.',
        question: 'What is the Composite pattern?',
        a: 'A pattern combining several small objects into one larger class',
        b: 'A pattern that walks a tree and applies an operation at each node',
        c: 'A pattern giving leaves and containers one shared interface',
        e: 'A pattern that builds a nested structure one level at a time',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'A folder and a file answer the same interface, so asking for a size works on either and the ' +
            'branching in the scenario disappears. Applying an operation at each node of a tree is closer to ' +
            'Visitor. The cost is that the shared interface has to include operations that only make sense on ' +
            'containers, so leaves end up with methods that do nothing or refuse.'
    },
    {
        setup: 'A search box builds its SQL by concatenating whatever the user typed.',
        question: 'What is the purpose of database prepared statements?',
        a: 'To open a transaction before the first statement is executed',
        b: 'To validate a query against the schema before it is allowed to run',
        c: 'To send SQL and values separately, keeping input out of the query',
        e: 'To convert query results into the types the application expects',
        mmr: 165,
        tags: ["Database & Data Persistence", "API Design & Communication"],
        explanation: 'The query is parsed before the values arrive, so a value can never become part of the statement and ' +
            'injection has nothing to exploit. That is a structural guarantee, not filtering, which is why it ' +
            'beats escaping user input by hand. For the search box, bind the typed text as a parameter; a check ' +
            'against the schema would not stop the injection. Reuse of the parsed plan is a genuine performance ' +
            'side effect rather than the reason to use them.'
    },
    {
        setup: 'A user pastes a URL that should open one item inside a nested view of your app.',
        question: 'What is the difference between shallow routing and deep linking?',
        a: 'Shallow routing loads a fresh page whereas deep linking updates in place',
        b: 'Deep linking works only within an application, never from outside it',
        c: 'Shallow changes the URL without reloading; deep linking targets specific content',
        e: 'Deep linking holds more state in memory than shallow routing does',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'They answer different questions and are often used together: shallow routing updates the browser ' +
            'history while the page stays loaded, and a deep link carries enough in the URL for the app to open ' +
            'one specific item. To say that shallow routing loads a fresh page inverts the first. The whole point ' +
            'of deep linking is that the link works from outside, as the pasted URL must here, which makes "only ' +
            'within an application" the confident wrong claim.'
    },
    {
        setup: 'A constructor takes eleven arguments, most optional, and call sites are unreadable.',
        question: 'What is the Builder pattern?',
        a: 'A pattern describing how a build pipeline assembles an artefact',
        b: 'A pattern that returns a fully configured object from one constructor call',
        c: 'A builder assembles a complex object step by step',
        e: 'A pattern deciding at runtime which concrete class to instantiate',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Each step is named, so the eleven arguments become eleven readable calls and the invalid ' +
            'combinations can be rejected before anything is constructed. One constructor call that takes ' +
            'everything is the problem in the scenario, not the pattern. Factory answers which class to create; ' +
            'Builder answers how to configure one whose class you already know.'
    },
    {
        setup: 'Nightly, records from three operational systems must land in a reporting warehouse.',
        question: 'What is the purpose of ETL processes?',
        a: 'To copy files between two servers on a fixed schedule',
        b: 'To stream events continuously as they are produced by the source',
        c: 'To extract data, reshape it, and load it into a target system',
        e: 'To take periodic backups of a database into cold storage',
        mmr: 175,
        tags: ["Database & Data Persistence"],
        explanation: 'Three steps, and the middle one is the reason the acronym exists: source systems disagree about ' +
            'shape, units and identifiers, and the transform reconciles them. A scheduled copy of files would ' +
            'leave those differences in place. The modern variant reverses the last two into ELT, loading raw ' +
            'data and transforming inside the warehouse, which is cheaper when storage is cheap.'
    },
    {
        setup: 'A marketing page must appear quickly and be readable by a crawler that runs little JavaScript.',
        question: 'What is the difference between server-side and client-side rendering?',
        a: 'Server-side rendering produces JSON that the browser converts to markup',
        b: 'Client-side rendering requires the server to run the same framework',
        c: 'Server-side sends finished HTML; client-side sends a shell to fill',
        e: 'Client-side rendering is safer because no template runs on the server',
        mmr: 165,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"],
        explanation: 'Where the markup is built decides what arrives first: finished HTML is visible and crawlable ' +
            'immediately, a shell is not until the script has downloaded and run. For the marketing page, send ' +
            'finished HTML, not JSON for the browser to convert. The trade runs the other way after the first ' +
            'paint, since a client-rendered app navigates by fetching data rather than whole pages.'
    },
    {
        setup: 'Every new record needs the same twenty defaults that one existing record already has.',
        question: 'What is the Prototype pattern?',
        a: 'A pattern for throwaway code written to prove an idea works',
        b: 'A pattern where objects inherit behaviour from a shared parent object',
        c: 'A pattern producing new objects by copying a configured instance',
        e: 'A pattern that chooses which subclass to instantiate at runtime',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Cloning a configured instance is cheaper than reconstructing one, and it means the caller does not ' +
            'need to know the concrete class or the twenty defaults. The configured part is where the value is. ' +
            'Inheriting from a shared parent object is JavaScript\'s prototype chain, not this pattern. The catch ' +
            'is copy depth: a shallow clone shares nested objects, so the new record can end up editing the ' +
            'original\'s state.'
    },
    {
        setup: 'A colleague asks what a database actually promises when it says a transaction committed.',
        question: 'What is the purpose of database ACID properties?',
        a: 'To define how the engine measures and reports its own throughput',
        b: 'To describe the isolation levels a transaction may choose between',
        c: 'To guarantee a transaction is atomic, consistent, isolated and durable',
        e: 'To let the planner reorder statements while preserving the result',
        mmr: 170,
        tags: ["Database & Data Persistence"],
        explanation: 'Four guarantees: all or nothing, constraints still hold, concurrent transactions do not see each ' +
            'other half-done, and a commit survives a crash. Isolation is the one that is negotiable in practice: ' +
            'engines offer levels, and most default to something weaker than full serialisability for throughput. ' +
            'Check the level your engine uses, and remember that levels adjust only one of the four.'
    },
    {
        setup: 'One version of a routine lists the steps to filter a collection and another states the condition.',
        question: 'What is the difference between imperative and declarative programming?',
        a: 'Imperative code runs on a virtual machine and declarative compiles natively',
        b: 'Declarative code is interpreted whereas imperative code is compiled',
        c: 'Imperative spells out the steps; declarative states the desired result',
        e: 'Declarative is the better paradigm for essentially every problem',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'How versus what, and the trade is control: declarative code is shorter and hands the strategy to ' +
            'something else, which is wonderful until the strategy chosen is the wrong one and you cannot reach it. SQL ' +
            'is the everyday example of both halves. Neither is a property of compilation, and neither is universally ' +
            'better, which makes the sweeping answer the one to distrust.'
    },
    {
        setup: 'Placing an order means calling six subsystems in a precise order, and three callers now do it.',
        question: 'What is the Facade pattern?',
        a: 'A pattern that presents a false interface to hide a system\'s real one',
        b: 'A pattern that stands in for an object and controls access to it',
        c: 'A single simplified interface sits in front of a complex subsystem',
        e: 'A pattern converting one interface into another a client expects',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'One method the three callers can use, with the ordering held in one place instead of copied three ' +
            'times. A facade simplifies without preventing: the subsystem stays reachable for callers that need ' +
            'more, which is what separates it from a Proxy controlling access and an Adapter translating an ' +
            'interface.'
    },
    {
        setup: 'A dashboard aggregate takes nine seconds to compute and is read hundreds of times an hour.',
        question: 'What is the purpose of database materialized views?',
        a: 'To present a stored query as a virtual table computed on each read',
        b: 'To keep a second copy of a table for reporting workloads',
        c: 'To store a query\'s results physically for later reads to reuse',
        e: 'To split a wide table into narrower ones that normalise better',
        mmr: 175,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The results are stored, so the nine seconds is paid on refresh rather than on every read. The cost ' +
            'that comes with that is staleness, which is the thing to decide about: how old an answer the ' +
            'dashboard can accept sets the refresh schedule. A virtual table computed on each read is an ordinary ' +
            'view, which is the thing a materialized view is defined against.'
    },
    {
        setup: 'Tapping a like button leaves the icon unchanged for 400 milliseconds while the request completes.',
        question: 'What is the difference between pessimistic and optimistic UI updates?',
        a: 'Pessimistic updates render sooner because they skip validation',
        b: 'Optimistic updates apply only once the server has confirmed them',
        c: 'Pessimistic waits for the server; optimistic renders first and reverts on failure',
        e: 'Optimistic updates have no rollback path once they are applied',
        mmr: 170,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"],
        explanation: 'Optimistic rendering bets the request will succeed and shows the result immediately, which is what ' +
            'removes the 400 milliseconds. Waiting until the server confirms is the pessimistic behaviour. The ' +
            'revert path is not optional: without it a failed request leaves the interface asserting something ' +
            'untrue. To say that optimistic updates have no rollback path denies that obligation outright.'
    },
    {
        setup: 'Your app must render an entire widget set for either a light or a dark theme, never a mixture.',
        question: 'What is the Abstract Factory pattern?',
        a: 'A factory declared abstract so subclasses must implement its methods',
        b: 'A factory that returns an interface rather than a concrete type',
        c: 'An interface for creating families of related products without naming classes',
        e: 'A pattern assembling one complex product through successive steps',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The word doing the work is families: one factory produces a matching set, so you cannot accidentally ' +
            'combine a light button with a dark panel. Choose the factory for the theme once, and every widget it ' +
            'makes will match. That is the difference from a plain Factory, which makes one kind of thing. A ' +
            'factory class declared abstract is the language-level reading of the word rather than the pattern.'
    },
    {
        setup: 'A report joins six tables and the team proposes copying the customer name onto the orders table.',
        question: 'What is the purpose of database denormalization?',
        a: 'To undo a migration that normalised the schema incorrectly',
        b: 'To remove constraints so that writes complete more quickly',
        c: 'To duplicate data deliberately so reads need fewer joins',
        e: 'To compress tables by removing columns nothing reads any more',
        mmr: 170,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'Deliberately is the word that separates this from a badly designed schema: the duplication is ' +
            'chosen, with the update problem accepted in exchange for the join saved. Writes do more work, not ' +
            'less, so faster writes are not the purpose. The obligation it creates is real, since a customer ' +
            'changing their name now means updating every copy, and forgetting one is how reports start ' +
            'disagreeing.'
    },
    {
        setup: 'You must run untrusted customer code and are choosing the isolation boundary.',
        question: 'What is the difference between containers and VMs in terms of isolation?',
        a: 'Containers isolate more strongly because each has its own kernel',
        b: 'Virtual machines rely on namespaces where containers rely on a hypervisor',
        c: 'Virtual machines isolate at the hypervisor with their own kernel',
        e: 'Containers are the more secure option for running untrusted code',
        mmr: 175,
        tags: ["DevOps & Infrastructure"],
        explanation: 'A container is separated by kernel features while sharing that kernel, so a kernel vulnerability is ' +
            'a path between containers; a virtual machine has its own kernel behind a hypervisor, which is a much ' +
            'smaller surface. For untrusted code that difference decides it. To say that each container has its ' +
            'own kernel, or that virtual machines rely on namespaces, inverts the relationship.'
    },
    {
        setup: 'Callers need to walk a collection whose storage might change from an array to a tree.',
        question: 'What is the Iterator pattern?',
        a: 'A language construct that repeats a block until a condition fails',
        b: 'A pattern that applies an operation to every element of a structure',
        c: 'A pattern giving sequential access without exposing the representation',
        e: 'A pattern that loads elements lazily as the consumer requests them',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Without exposing the representation is the clause that matters: callers get one element after ' +
            'another and never learn whether they came from an array or a tree, so the storage can change ' +
            'underneath them. Laziness is something iterators often enable rather than part of the definition.'
    },
    {
        setup: 'The database is unreachable and requests are piling up waiting for connections.',
        question: 'What is the purpose of database connection timeouts?',
        a: 'To cap how long a single query is permitted to run',
        b: 'To close a connection once it has served a set number of statements',
        c: 'To stop a caller waiting indefinitely when a connection cannot be had',
        e: 'To recycle connections so the pool never hands out a stale one',
        mmr: 160,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'Without a bound, an unreachable database converts into threads blocked forever and an outage that ' +
            'spreads to everything sharing the pool. Note the distinction from a statement timeout, which bounds ' +
            'a query that is running: this one bounds the wait to get a connection at all, and a healthy service ' +
            'usually wants both.'
    },
    {
        setup: 'An order spans three services and must not leave stock reserved when payment fails.',
        question: 'What is the difference between saga pattern and two-phase commit?',
        a: 'A saga holds locks for longer, whereas 2PC releases them immediately',
        b: 'Two-phase commit works across services while sagas work in one process',
        c: 'A saga compensates to undo; 2PC holds locks until all agree',
        e: 'Two-phase commit scales better because no coordinator is involved',
        mmr: 185,
        tags: ["Distributed Systems & Microservices", "Architecture & Design Patterns"],
        explanation: 'A saga commits each step for real and undoes earlier ones with compensating actions when a later ' +
            'step fails, so nothing is held and other users see intermediate states. For the order, a failed ' +
            'payment triggers a step that releases the stock. Two-phase commit keeps everyone locked until all ' +
            'participants agree, which gives atomicity and blocks if the coordinator dies. To say that a saga ' +
            'holds locks for longer states the properties backwards.'
    },
    {
        setup: 'Your business rules import the Postgres client directly and you are asked to invert that.',
        question: 'What is dependency inversion principle?',
        a: 'Dependencies should be resolved in reverse order of declaration',
        b: 'A container should construct and wire every object the app uses',
        c: 'High-level and low-level modules should both depend on abstractions',
        e: 'Every dependency should be passed in rather than constructed inside',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Both sides depend on an interface, and the important detail is who owns it: the business rules ' +
            'declare the interface they need, and the database code implements it, which is what reverses the ' +
            'arrow. Dependency injection, where every dependency is passed in rather than constructed inside, is ' +
            'a technique often used to satisfy this and is not the same principle.'
    },
    {
        setup: 'An orchestrator needs to know when to route traffic to a new instance and when to restart it.',
        question: 'What is the purpose of health checks in microservices?',
        a: 'To report code quality metrics from each service to a dashboard',
        b: 'To confirm a service has enough capacity for the traffic it expects',
        c: 'To let the platform tell whether a service is alive and ready',
        e: 'To restart any service whose response times exceed a threshold',
        mmr: 170,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"],
        explanation: 'Alive and ready are two different questions and the scenario needs both: liveness failing means ' +
            'restart me, readiness failing means keep traffic away for now. Conflating them is the common ' +
            'mistake, because a service that is briefly busy gets killed instead of drained.'
    },
    {
        setup: 'A deployment is under CPU pressure and you must choose between more pods and bigger ones.',
        question: 'What is the difference between horizontal pod autoscaling and vertical scaling?',
        a: 'Horizontal autoscaling changes CPU limits while vertical adds replicas',
        b: 'Vertical scaling happens automatically whereas horizontal needs configuring',
        c: 'HPA changes how many pods run; vertical what each gets',
        e: 'Vertical scaling responds faster because no scheduling is required',
        mmr: 175,
        tags: ["DevOps & Infrastructure"],
        explanation: 'Count versus size. The practical difference is disruption: adding pods leaves the running ones ' +
            'alone, while changing a pod\'s resources generally means replacing it, which is why the two are ' +
            'awkward to run together on the same workload. To say that horizontal autoscaling changes CPU limits ' +
            'while vertical adds replicas inverts them.'
    },
    {
        setup: 'Every caller of a lookup has to check for null before using the result.',
        question: 'What is the null object pattern?',
        a: 'A pattern that centralises all the null checks into one helper',
        b: 'A wrapper type that makes the absence of a value explicit',
        c: 'A stand-in object with neutral behaviour, used instead of returning null',
        e: 'A guard clause that returns early whenever an argument is null',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The absent case is represented by a real object that does nothing harmful, so callers stop branching ' +
            'and the neutral behaviour lives in one place. Use it only where doing nothing is a safe answer. A ' +
            'wrapper type for a value that may be absent is an option or maybe type, which solves the same ' +
            'problem by the opposite move: making absence explicit rather than invisible.'
    },
    {
        setup: 'A report query works and takes eleven seconds, and the plan shows a sequential scan.',
        question: 'What is the purpose of database query optimization?',
        a: 'To reformat SQL so that it reads more clearly to the next developer',
        b: 'To rewrite queries into the dialect the target database prefers',
        c: 'To reduce the time and resources a query needs to return its result',
        e: 'To compress the result set before it travels back to the client',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The answer must not change; only the cost of reaching it. That constraint is what makes the ' +
            'execution plan the tool rather than intuition, since the plan says which step is expensive and why. ' +
            'Here, check first whether an index can replace the sequential scan. Compressing the result set only ' +
            'shortens the transfer and leaves the expensive scan as it is. Reformatting SQL is a readability ' +
            'change and has no effect on the plan.'
    },
    {
        setup: 'An endpoint kicks off a report that takes two minutes and the client is holding the connection open.',
        question: 'What is the difference between synchronous and asynchronous APIs?',
        a: 'Synchronous calls return faster because there is no queue involved',
        b: 'Asynchronous APIs guarantee delivery whereas synchronous ones do not',
        c: 'Synchronous calls block until the response; asynchronous ones do not',
        e: 'Asynchronous APIs hold no state between one request and the next',
        mmr: 160,
        tags: ["API Design & Communication", "Concurrency & Async Programming"],
        explanation: 'Whether the caller waits is the difference. For the scenario the asynchronous shape is the fit: ' +
            'accept the request, return an identifier immediately, and let the client poll or be called back, so ' +
            'no connection is held for two minutes. Not waiting is no guarantee of delivery, since the queued ' +
            'work can still fail. The cost is that the client now has to track work it cannot see finish.'
    },
    {
        setup: 'Creating a database connection or a worker thread costs milliseconds and happens thousands of times.',
        question: 'What is the object pool pattern?',
        a: 'A pattern that shares one instance across the whole application',
        b: 'A pattern that defers creating an object until it is first needed',
        c: 'A pattern keeping expensive objects and handing them out again',
        e: 'A technique that allocates a large block of memory in one go',
        mmr: 170,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"],
        explanation: 'The cost of construction is paid once per object rather than once per use, which is why connection ' +
            'pools exist. Sharing one instance across the application is a singleton, while a pool lends each of ' +
            'its objects to one caller at a time. The obligation a pool creates is resetting state: an object ' +
            'handed back dirty leaks one caller\'s data into the next, which is the bug pools are most known for.'
    },
    {
        setup: 'Twelve services each implement their own authentication and rate limiting, slightly differently.',
        question: 'What is the purpose of API gateways?',
        a: 'To generate client libraries from the published API specification',
        b: 'To keep a registry of which services are currently reachable',
        c: 'One entry point handling auth, routing and rate limiting for many services',
        e: 'To cache every response so that backends are rarely called at all',
        mmr: 175,
        tags: ["Distributed Systems & Microservices", "API Design & Communication"],
        explanation: 'Concerns every service needs and none should own move to the edge, so they are implemented once and ' +
            'consistently. A registry of reachable services is service discovery, which a gateway can consult ' +
            'when it routes. Caching responses is something a gateway can do, not the reason to have one. The ' +
            'risk to watch is the gateway becoming a place where business logic accumulates, at which point it is ' +
            'a single point of failure that every team has to coordinate through.'
    },
    {
        setup: 'Two subscribers attach to the same stream and one of them receives nothing that arrived earlier.',
        question: 'What is the difference between hot and cold observables?',
        a: 'Hot observables emit synchronously while cold ones emit asynchronously',
        b: 'Cold observables push values whereas hot ones must be pulled',
        c: 'Hot observables share one execution; cold ones run per subscriber',
        e: 'Cold observables can only ever produce values synchronously',
        mmr: 180,
        tags: ["Concurrency & Async Programming"],
        explanation: 'A cold observable starts its work for each subscriber, so every subscriber sees the sequence from ' +
            'the beginning; a hot one is already running and shares it, so a late subscriber misses whatever ' +
            'happened before it arrived, which is the scenario. Whether values arrive synchronously or ' +
            'asynchronously is a separate matter. Cold execution is the usual cause of an HTTP call firing twice ' +
            'because two components subscribed.'
    },
    {
        setup: 'Eligibility rules keep multiplying and each report combines them slightly differently.',
        question: 'What is the specification pattern?',
        a: 'A pattern for keeping written requirements alongside the code',
        b: 'A pattern that validates input at the boundary of the application',
        c: 'A business rule becomes an object, combinable with others',
        e: 'A fluent interface for assembling database queries programmatically',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Each rule is an object that can answer whether something satisfies it, and because they are objects ' +
            'they combine, so a new report is a combination rather than new code. Validating input at the ' +
            'boundary is one place to use such a rule, not what the pattern is. The usual complication is ' +
            'translating a composed specification into a query rather than filtering in memory.'
    },
    {
        setup: 'The server loses power mid-transaction and restarts with the data files partly updated.',
        question: 'What is the purpose of database write-ahead logging?',
        a: 'To keep an audit record of who changed which rows and when',
        b: 'To replicate committed changes out to the standby servers',
        c: 'To write changes to the log before the data pages, enabling recovery',
        e: 'To batch small writes so the disk sees fewer, larger operations',
        mmr: 180,
        tags: ["Database & Data Persistence"],
        explanation: 'Before is the entire idea: the intention is durable ahead of the change, so recovery can replay what ' +
            'was committed and roll back what was not. That is how the D in ACID is actually delivered. ' +
            'Replication commonly ships the same log, which is a use of it rather than its purpose. After a ' +
            'crash, expect the database to replay the log before it accepts work.'
    },
    {
        setup: 'One API names things and uses HTTP verbs on them; another exposes endpoints named for actions.',
        question: 'What is the difference between REST and RPC?',
        a: 'REST runs over HTTP whereas RPC requires its own binary transport',
        b: 'RPC keeps no state between calls while REST maintains a session',
        c: 'REST models resources acted on by verbs; RPC exposes the actions themselves',
        e: 'RPC is faster in every case because its payloads are always smaller',
        mmr: 170,
        tags: ["API Design & Communication"],
        explanation: 'Nouns against verbs. REST gets uniform semantics and cacheability from the small fixed method set, ' +
            'and pays when an operation does not fit the shape of acting on a resource. RPC says exactly what it ' +
            'does and gives up those uniform properties. RPC over HTTP is common, so the idea that RPC requires ' +
            'its own binary transport is wrong, although people often assume it.'
    },
    {
        setup: 'A rarely used component costs half a second to construct and is created on every page load.',
        question: 'What is the lazy initialization pattern?',
        a: 'A code smell where work is deferred until it becomes urgent',
        b: 'A pattern that constructs every dependency eagerly at startup',
        c: 'An object is not created until the first time something asks for it',
        e: 'A cache that keeps the result of the first call for later reuse',
        mmr: 165,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"],
        explanation: 'Nothing is built until it is needed, so the pages that never touch the component pay nothing. ' +
            'Keeping a result for later reuse is caching, while the lazy part is the delay before the first ' +
            'creation. Two costs come with it: the first caller absorbs the half second, and under concurrency ' +
            'two callers can both find it missing and construct it, which is why lazy initialisation and locking ' +
            'usually appear together.'
    },
    {
        setup: 'Reporting queries are slowing down the same database that serves customer writes.',
        question: 'What is the purpose of database read replicas?',
        a: 'To hold an archived copy of data that the primary has deleted',
        b: 'To split the rows across servers so each holds a distinct subset',
        c: 'To serve read traffic elsewhere, taking load off the primary',
        e: 'To encrypt data at rest without slowing the primary database',
        mmr: 170,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"],
        explanation: 'Every replica holds the whole dataset, so reads distribute and writes still go to one place, which ' +
            'is why replicas help this scenario and do nothing for write capacity. One consequence decides where ' +
            'they can be used: replication lag means a read straight after a write may not see it. Splitting the ' +
            'rows so each server holds a distinct subset is sharding, which is the answer to write volume.'
    },
    {
        setup: 'A helper sorts the list you passed it, and the caller finds its own list reordered.',
        question: 'What is the difference between mutable and immutable data structures?',
        a: 'Immutable structures are copied on read while mutable ones are not',
        b: 'Mutable structures are safe to share between threads without locking',
        c: 'Mutable values change in place; immutable ones cannot',
        e: 'Immutable structures always consume more memory than mutable ones',
        mmr: 160,
        tags: ["Architecture & Design Patterns"],
        explanation: 'In place is the phrase that matters, and the scenario is the cost of it: sharing a mutable structure ' +
            'means every holder can be surprised by every other. Immutability is what makes sharing across ' +
            'threads safe without locks, so the claim that mutable structures are the safe ones to share has it ' +
            'exactly backwards. An immutable update makes a new version, but versions can share their unchanged ' +
            'parts, so they do not always use more memory.'
    },
    {
        setup: 'Prices are stored as floating-point numbers and totals are off by a cent.',
        question: 'What is the money pattern?',
        a: 'A pattern describing how payment providers should be integrated',
        b: 'A pattern that stores amounts as floating-point values with rounding',
        c: 'A value object pairing amount with currency and its arithmetic',
        e: 'A wrapper ensuring decimal precision is preserved in calculations',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Carrying the currency with the amount is half the value and the arithmetic is the other half: the ' +
            'type can refuse to add dollars to euros, and can round and allocate in one audited place. Decimal ' +
            'precision is a real requirement the pattern usually satisfies with integer minor units, and a ' +
            'wrapper that only preserves precision is not the whole idea.'
    },
    {
        setup: 'The same expensive lookup query runs unchanged hundreds of times a minute.',
        question: 'What is the purpose of database query caching?',
        a: 'To keep a record of every query the database has executed',
        b: 'To hold the compiled plan so the query need not be reparsed',
        c: 'To return a stored result when the same query is asked again',
        e: 'To reorganise tables so that the common queries touch fewer rows',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The stored result skips the work entirely, which is a bigger saving than skipping the parse. Holding ' +
            'the compiled plan is plan caching, a different and complementary mechanism. The hard part is ' +
            'invalidation: a cached result must be discarded when the underlying rows change, which is why ' +
            'several engines abandoned built-in query caches.'
    },
    {
        setup: 'Two transactions read the same row, both modify it, and one update disappears.',
        question: 'What is the difference between optimistic and pessimistic concurrency control?',
        a: 'Optimistic control uses row versions while pessimistic uses timestamps',
        b: 'Pessimistic control detects the conflict once the transaction has committed',
        c: 'Optimistic lets writes proceed and fails at commit; pessimistic blocks first',
        e: 'Pessimistic control keeps no state, so nothing has to be released',
        mmr: 180,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'Both prevent the lost update in the scenario and they do it at opposite ends: optimistic detects the ' +
            'clash at commit and asks the loser to retry, pessimistic prevents it by locking and makes the second ' +
            'transaction wait. Optimistic control detects the conflict rather than eliminating it, which is why a ' +
            'retry path is mandatory.'
    },
    {
        setup: 'A guest customer has no account, and every method now begins by checking for that.',
        question: 'What is the special case pattern?',
        a: 'A handler that catches the exceptions an unusual input might raise',
        b: 'A branch at the top of a method dealing with the awkward inputs',
        c: 'A subclass encoding the unusual case, sparing callers a conditional',
        e: 'A registry mapping each known edge case onto its own handler',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'A GuestCustomer type answers the same interface with the guest behaviour built in, so the checks ' +
            'disappear from every caller into one class. The mechanism is polymorphism instead of a conditional, ' +
            'so a branch at the top of each method is what the pattern removes. This is the same family as the ' +
            'null object pattern, which is the special case where the special thing is absence.'
    },
    {
        setup: 'An events table holds five years of rows and almost every query asks about last month.',
        question: 'What is the purpose of database partitioning?',
        a: 'To move each table onto a database server of its own',
        b: 'To keep a full copy of every table on several machines',
        c: 'To split one table into pieces each query can scan selectively',
        e: 'To take a backup of each section of the data independently',
        mmr: 175,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The engine can skip whole partitions that cannot contain matching rows, so a query about last ' +
            'month never touches the other four years. That is partition pruning, and it only works when the query ' +
            'filters on the partition key. Dropping an old partition also replaces a slow bulk delete with an instant ' +
            'operation. Note the difference from sharding: partitioning stays within one database.'
    },
    {
        setup: 'A caller needs to reach a service whose instances come and go, then pick one of them.',
        question: 'What is the difference between service discovery and load balancing?',
        a: 'Discovery spreads traffic while load balancing keeps the address list',
        b: 'Load balancing happens at startup and discovery on every request',
        c: 'Discovery lists the instances; balancing chooses between them',
        e: 'Load balancing can only ever be done on the client side',
        mmr: 175,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'Two steps in sequence, and they are usually implemented together, which is why they get conflated: ' +
            'discovery produces the list, balancing selects from it. Addresses change as instances come and go, ' +
            'so something must track the live ones before a choice is possible. Saying that discovery spreads the ' +
            'traffic and balancing keeps the address list swaps them, which is the mistake worth catching, since ' +
            'a system can have discovery with no balancing at all.'
    },
    {
        setup: 'An auditor asks not just what an account balance is now, but how it reached that figure.',
        question: 'What is the event sourcing pattern?',
        a: 'A pattern for emitting application events to a monitoring system',
        b: 'A pattern where services communicate only by publishing events',
        c: 'The stored sequence of changes yields the current state',
        e: 'A separate audit table recording every change made to the data',
        mmr: 185,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"],
        explanation: 'Nothing is overwritten: the events are the truth and current state is a fold over them, so the ' +
            'auditor\'s question is answerable by construction and you can rebuild state as of any past moment. A ' +
            'separate audit table records history alongside a mutable current row, which is the conventional ' +
            'approach and can disagree with itself.'
    },
    {
        setup: 'A table that is heavily updated keeps growing on disk even though the row count is flat.',
        question: 'What is the purpose of database vacuum operations?',
        a: 'To delete rows that have passed their configured retention period',
        b: 'To rebuild every index so lookups stop degrading over time',
        c: 'To reclaim space from dead rows and refresh the planner statistics',
        e: 'To take a consistent backup while the database keeps serving',
        mmr: 170,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'In a multi-version engine an update writes a new row version and leaves the old one behind, which is ' +
            'exactly the growth in the scenario. Vacuum reclaims those and, when it runs with analyze, refreshes ' +
            'the statistics the planner relies on. The second half matters as much: stale statistics produce bad ' +
            'plans. Rebuilding every index is a separate maintenance operation.'
    },
    {
        setup: 'Your integration checks a partner API every thirty seconds and almost always finds nothing new.',
        question: 'What is the difference between polling and webhooks?',
        a: 'Polling delivers the update the instant it happens on the server',
        b: 'Webhooks require the client to hold a connection open continuously',
        c: 'Polling asks repeatedly; a webhook arrives on the event itself',
        e: 'Webhooks consume more bandwidth because each carries a full payload',
        mmr: 165,
        tags: ["API Design & Communication"],
        explanation: 'Pull against push. Polling wastes most of its requests and is simple, needs nothing publicly ' +
            'reachable, and cannot silently stop. Webhooks are efficient and timely and require an endpoint that ' +
            'is reachable, verified and tolerant of retries. They do not need a connection held open, because ' +
            'each event arrives as its own request. Polling is not fully reliable either, since anything changing ' +
            'twice between polls is still missed.'
    },
    {
        setup: 'A legacy system must be replaced and cannot be taken offline for the rewrite.',
        question: 'What is the strangler fig pattern?',
        a: 'A deployment approach where the old version is kept warm alongside',
        b: 'A rewrite carried out on a branch and merged once it is complete',
        c: 'New code takes over piece by piece until the legacy system can go',
        e: 'Two identical environments with traffic switched between them',
        mmr: 180,
        tags: ["Architecture & Design Patterns", "DevOps & Infrastructure"],
        explanation: 'A facade in front routes each capability to whichever system owns it now, and capabilities move ' +
            'across one at a time until nothing routes to the old system. Every step is releasable and ' +
            'reversible, which a rewrite on a branch is not. Two identical environments with traffic switched ' +
            'between them is blue-green, which switches versions of the same system rather than migrating between ' +
            'two.'
    },
    {
        setup: 'A bulk import must not interleave with other writes to the same table.',
        question: 'What is the purpose of database table locking?',
        a: 'To restrict which users are permitted to read a given table',
        b: 'To keep a table in memory so that queries against it stay fast',
        c: 'To serialise access so concurrent writes cannot corrupt the data',
        e: 'To hold a table steady while a backup of it is taken',
        mmr: 165,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'Ordering the access is what protects the data, and a table lock is the blunt version: correct, and ' +
            'it stops everyone rather than only the conflicting writer. Row-level locking is the finer-grained ' +
            'tool and the usual default. Holding a table steady for a backup is one use of a lock, not its ' +
            'purpose. Restricting which users may read a table is access control and a different mechanism ' +
            'entirely.'
    },
    {
        setup: 'You have two datacentres and must decide whether the second one serves traffic.',
        question: 'What is the difference between active-active and active-passive failover?',
        a: 'Active-active keeps one node idle while active-passive uses them all',
        b: 'Active-passive needs synchronous replication and active-active does not',
        c: 'Active-active serves from every node; active-passive holds one in reserve',
        e: 'Active-passive is the more reliable because nothing is shared',
        mmr: 175,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"],
        explanation: 'Active-active uses the capacity you are paying for and proves continuously that the second site ' +
            'works, at the cost of handling writes in two places. Active-passive is simpler and carries the risk ' +
            'that the standby is never exercised until the day it matters. Either design can replicate ' +
            'synchronously or asynchronously, so replication does not tell them apart. Saying that active-active ' +
            'keeps one node idle inverts the two.'
    },
    {
        setup: 'Your write model is a normalised set of tables and the read side needs a wide denormalised view.',
        question: 'What is the CQRS pattern?',
        a: 'A rule that a method must not both return data and change state',
        b: 'A pattern requiring reads and writes to hit separate databases',
        c: 'A design giving reads and writes separately optimised models',
        e: 'A repository split into one interface for reads and one for writes',
        mmr: 185,
        tags: ["Architecture & Design Patterns"],
        explanation: 'One model cannot suit both normalised writes and wide denormalised reads, so each side gets its own. ' +
            'That means two models rather than two databases: separate stores are one way to do it and are not ' +
            'required, which makes requiring them the tempting overstatement. The rule that a method must not ' +
            'both return data and change state is command query separation, the method-level rule this is named ' +
            'after. Splitting a repository into two interfaces is not enough while both share one model.'
    },
    {
        setup: 'A report reads rows that another transaction later rolls back.',
        question: 'What is the purpose of database isolation levels?',
        a: 'To determine which schemas a given connection is allowed to reach',
        b: 'To set how long a transaction may run before it is aborted',
        c: 'To control what one transaction can see of another\'s uncommitted work',
        e: 'To encrypt each transaction so other sessions cannot observe it',
        mmr: 180,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'Each level permits a named set of anomalies: dirty reads, which is the scenario and the case of ' +
            'uncommitted work, then non-repeatable reads and phantoms, which come from work another transaction ' +
            'has committed. The levels exist to let you make a trade, since stricter isolation costs concurrency. ' +
            'They decide what is visible between transactions, not which schemas a connection can reach, and they ' +
            'encrypt nothing. Most engines default to something short of full serialisability, so the anomalies ' +
            'your code must tolerate are a choice somebody already made.'
    },
    {
        setup: 'One proxy sits on the corporate network for outbound traffic, another in front of your servers.',
        question: 'What is the difference between forward proxy and reverse proxy?',
        a: 'A forward proxy terminates TLS while a reverse proxy passes it through',
        b: 'Reverse proxies sit on the client machine and forward proxies at the edge',
        c: 'A forward proxy acts for the client; a reverse proxy acts for the server',
        e: 'Reverse proxies exist purely to cache responses close to users',
        mmr: 170,
        tags: ["DevOps & Infrastructure", "Distributed Systems & Microservices"],
        explanation: 'Who the proxy represents is the whole distinction: one hides the client from the server, the other ' +
            'hides the servers from the client. Everything else follows. Load balancing is a reverse-proxy job, ' +
            'and so is caching close to users, but neither is its only purpose. Both kinds can terminate TLS, so ' +
            'that does not tell them apart.'
    },
    {
        setup: 'Classes call a global registry to fetch whatever collaborator they need.',
        question: 'What is the service locator pattern?',
        a: 'A component that discovers the network addresses of running services',
        b: 'A pattern where each class constructs the collaborators it needs',
        c: 'A central registry classes ask for the dependency they want',
        e: 'A container that injects dependencies through the constructor',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The class pulls its dependencies instead of being handed them, which is the difference from ' +
            'dependency injection and the reason it is often called an anti-pattern: the dependencies no longer ' +
            'appear in the constructor, so you cannot tell what a class needs without reading its body. ' +
            'Discovering the network addresses of running services is service discovery, a network concern with a ' +
            'similar name.'
    },
    {
        setup: 'Under load your service exhausts the database connection limit and other applications are refused.',
        question: 'What is the purpose of database connection pooling parameters?',
        a: 'To record how many connections each application has opened',
        b: 'To decide which replica a pooled connection should be opened against',
        c: 'To bound pool size and decide when idle connections are discarded',
        e: 'To configure the encryption used on connections in the pool',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The maximum is the one that matters here, because it is what stops one service consuming the ' +
            'database\'s whole connection budget. Idle timeouts and lifetimes matter for a different reason: a ' +
            'connection held too long can be silently dropped by a firewall and fail on next use. Choosing which ' +
            'replica to connect to is a routing decision, not a matter of pool size.'
    },
    {
        setup: 'A CPU-heavy job must run in parallel and the language has a global interpreter lock.',
        question: 'What is the difference between thread pool and process pool?',
        a: 'A thread pool can run on several cores while a process pool cannot',
        b: 'Process pools share memory whereas thread pools copy it per worker',
        c: 'Threads share the process memory; separate processes each have their own',
        e: 'A process pool is the safer choice in every situation',
        mmr: 175,
        tags: ["Concurrency & Async Programming"],
        explanation: 'Shared memory makes threads cheap to start and cheap to communicate between, and it is what requires ' +
            'locking. Separate address spaces make processes expensive and independent, which is what sidesteps ' +
            'an interpreter lock for CPU-bound work. Saying that process pools share memory, or that they cannot ' +
            'run on several cores, inverts the relationship.'
    },
    {
        setup: 'One request touches four repositories and each saves immediately, so a later failure leaves half-written data.',
        question: 'What is the unit of work pattern?',
        a: 'A pattern that measures how much work a component performs',
        b: 'A pattern that opens a transaction around every repository call',
        c: 'A tracker holding changes in memory and committing them together',
        e: 'A repository method that saves an entity and its children at once',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"],
        explanation: 'Nothing is written until the end, so the four repositories contribute to one commit and the ' +
            'half-written state in the scenario cannot occur. Opening a transaction around every repository call ' +
            'is the failure being described rather than the fix: a transaction per call is exactly what leaves ' +
            'partial data behind.'
    },
    {
        setup: 'A query is slow and you want to know what the engine intends to do before you change anything.',
        question: 'What is the purpose of database explain plans?',
        a: 'To render a query in a form that is easier for people to read',
        b: 'To report how long a query took the last time it was executed',
        c: 'To show the path the planner chose, and what it expects that to cost',
        e: 'To lay the result set out in a more readable column format',
        mmr: 170,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The plan is the engine telling you its strategy and its estimates, which turns tuning from guesswork ' +
            'into reading. It does not report how long the query took last time. The detail worth carrying: those ' +
            'are estimates, and when they diverge wildly from reality the cause is usually stale statistics, ' +
            'which is why the analyze variant that reports actual rows is the more useful one.'
    },
    {
        setup: 'A user posts a comment then a reply to it, and another user sees the reply before the comment.',
        question: 'What is the difference between eventual consistency and causal consistency?',
        a: 'Eventual consistency is the stronger of the two guarantees',
        b: 'Causal consistency guarantees every replica agrees immediately',
        c: 'Causal preserves the order of related operations; eventual guarantees neither',
        e: 'Eventual consistency is faster because fewer replicas are contacted',
        mmr: 185,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'Causal consistency rules out exactly the anomaly in the scenario: operations that depend on each ' +
            'other are seen in order, while unrelated ones may be seen in any order. That makes it stronger than ' +
            'eventual and weaker than strong, so it does not promise that every replica agrees immediately. The ' +
            'two differ in the order they guarantee, not in how many replicas an operation contacts. It is ' +
            'tracked with logical clocks and version vectors rather than synchronised time, which is the fragile ' +
            'approach it avoids.'
    },
    {
        setup: 'A collision routine must behave differently for every pairing of two shape types.',
        question: 'What is the double dispatch pattern?',
        a: 'A messaging approach where each message is deliberately sent twice',
        b: 'A pattern where a method is overloaded on two parameter types',
        c: 'A pattern where the runtime types of two objects choose the method',
        e: 'A pattern where a handler delegates to a second handler in turn',
        mmr: 180,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Ordinary method calls dispatch on one runtime type, the receiver, and overload resolution uses the ' +
            'static type of the argument, which is why overloading a method on two parameter types is not the ' +
            'same thing. Two chained calls let both runtime types participate. This is how the Visitor pattern ' +
            'works underneath.'
    },
    {
        setup: 'A bad deployment corrupted data at 14:05 and the last full backup is from midnight.',
        question: 'What is the purpose of database WAL archiving?',
        a: 'To delete old log segments once the disk begins to fill up',
        b: 'To keep the log in memory so recovery does not need the disk',
        c: 'To retain log segments for restoring to any chosen moment',
        e: 'To compress the database files so backups transfer more quickly',
        mmr: 180,
        tags: ["Database & Data Persistence", "DevOps & Infrastructure"],
        explanation: 'Restore the midnight backup, replay the archived log up to 14:04, and stop. That capability is ' +
            'called point-in-time recovery. Without the archive your only options are midnight or nothing. ' +
            'Deleting old log segments is the default behaviour that archiving guards against, since a database ' +
            'recycles log segments once they are no longer needed for crash recovery.'
    },
    {
        setup: 'Your database pods come back with new names and empty volumes after a restart.',
        question: 'What is the difference between stateful sets and deployments in Kubernetes?',
        a: 'A Deployment can mount persistent volumes and a StatefulSet cannot',
        b: 'StatefulSets replace pods in parallel while Deployments do so in order',
        c: 'A StatefulSet gives each pod a stable name and its own volume',
        e: 'Deployments roll out faster because they skip the readiness check',
        mmr: 180,
        tags: ["DevOps & Infrastructure"],
        explanation: 'A Deployment treats pods as interchangeable, which is right for stateless replicas and wrong for a ' +
            'database, and is exactly the symptom in the scenario. A StatefulSet gives stable identity, stable ' +
            'storage and ordered start and stop. So the claims that a StatefulSet cannot mount persistent ' +
            'volumes, or that it replaces pods in parallel while a Deployment goes in order, invert real ' +
            'properties.'
    },
    {
        setup: 'One request loads the same customer through two code paths and gets two objects that disagree.',
        question: 'What is the identity map pattern?',
        a: 'A pattern for mapping user accounts onto their access permissions',
        b: 'A pattern assigning every entity a globally unique identifier',
        c: 'A row read twice in one session returns the same object instance',
        e: 'A shared instance of each entity held for the life of the process',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"],
        explanation: 'One instance per row per session, so the two code paths in the scenario hold the same object and ' +
            'cannot diverge. Saving a query is a side benefit rather than the purpose. The scope is the important ' +
            'limit: per session, not per process, which is what an instance shared for the life of the process ' +
            'gets wrong and why it is not a general cache.'
    },
    {
        setup: 'After a crash the database takes twenty minutes to start, replaying log records.',
        question: 'What is the purpose of database checkpoints?',
        a: 'To mark a point a transaction can be rolled back to later',
        b: 'To pause writes briefly so a consistent snapshot can be taken',
        c: 'Dirty pages are flushed to disk, bounding how much replay recovery needs',
        e: 'To take a full backup of the database at a scheduled interval',
        mmr: 175,
        tags: ["Database & Data Persistence"],
        explanation: 'Recovery only has to replay from the last checkpoint, so checkpointing more often shortens the ' +
            'twenty minutes and costs steady write traffic while the system is healthy. That trade is the whole ' +
            'tuning decision. A point a transaction can be rolled back to is a savepoint, which is a ' +
            'transaction-level feature with a similar name.'
    },
    {
        setup: 'One uploaded file must be processed by four independent handlers, then their results combined.',
        question: 'What is the difference between fan-out and fan-in messaging patterns?',
        a: 'Fan-out sends to one consumer while fan-in sends to many',
        b: 'Fan-in delivers each message once whereas fan-out duplicates it',
        c: 'Fan-out spreads one message to many; fan-in gathers many into one',
        e: 'Fan-in consumes more memory because it must buffer every reply',
        mmr: 175,
        tags: ["Distributed Systems & Microservices", "Architecture & Design Patterns"],
        explanation: 'The scenario is both halves in sequence, which is how they usually appear: fan out the work, fan in ' +
            'the results. Saying that fan-out sends to one consumer and fan-in to many reverses the two. Fan-out ' +
            'does copy the message, but fan-in combines replies and does not promise that each one is delivered ' +
            'once. The hard part is always the fan-in, because something has to know how many replies to expect ' +
            'and what to do when one never arrives.'
    },
    {
        setup: 'Your entity classes have grown save and load methods and now import the database driver.',
        question: 'What is the data mapper pattern?',
        a: 'A pattern for transforming data into charts and visual displays',
        b: 'A pattern where the entity knows how to save and load itself',
        c: 'A separate layer moves data between objects and storage, keeping both ignorant',
        e: 'A tool generating the SQL for each entity from its class definition',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"],
        explanation: 'The mapper knows about both sides and neither side knows about the mapper, which is what lets the ' +
            'domain model be shaped by the business and the schema by the database. An entity that knows how to ' +
            'save and load itself is Active Record, the pattern in the scenario and the direct alternative. A ' +
            'Repository often sits in front of a mapper.'
    },
    {
        setup: 'A shared reporting table holds rows for many tenants and each must see only their own.',
        question: 'What is the purpose of database row-level security?',
        a: 'To encrypt each row separately so a leak exposes only one record',
        b: 'To grant or revoke access to whole tables on a per-user basis',
        c: 'To filter which rows each user may see, by policy',
        e: 'To split rows across partitions according to who owns them',
        mmr: 175,
        tags: ["Database & Data Persistence"],
        explanation: 'The policy is applied by the database, so a query that forgets its tenant filter still returns only ' +
            'that tenant\'s rows. That is the value: the guarantee does not depend on every query being written ' +
            'correctly. Granting or revoking access to whole tables is ordinary table-level permissions, which ' +
            'cannot express a rule about rows within a table.'
    },
    {
        setup: 'A risky release should reach a small share of real users before everyone gets it.',
        question: 'What is the difference between blue-green and canary deployments?',
        a: 'Blue-green shifts traffic gradually while canary switches all at once',
        b: 'Canary needs two full environments where blue-green needs only one',
        c: 'Blue-green cuts everyone over at once; canary exposes a share first',
        e: 'Canary consumes more resources because both versions run indefinitely',
        mmr: 175,
        tags: ["DevOps & Infrastructure"],
        explanation: 'Blue-green optimises for rollback speed and moves everyone together, so a defect reaches all users ' +
            'for however long it takes to notice. Canary optimises for blast radius and takes longer to complete. ' +
            'The scenario asks for canary. Saying that blue-green shifts traffic gradually while canary switches ' +
            'all at once swaps the two. Blue-green has no downtime at cutover, which is one of its selling ' +
            'points.'
    },
    {
        setup: 'Some documents in a library also support digital signing and most do not.',
        question: 'What is the extension object pattern?',
        a: 'A plugin architecture for adding features to a browser',
        b: 'A language feature letting methods be added to an existing type',
        c: 'An object exposes extra interfaces that clients can query for at runtime',
        e: 'A wrapper adding behaviour around every call to the original object',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'A client asks an object whether it supports an interface and uses it if the answer is yes, which ' +
            'keeps the base type small instead of adding methods most implementations must refuse. A language ' +
            'feature that adds methods to a type gives them to every instance, with nothing to query at runtime. ' +
            'A wrapper around every call is a decorator, which clients do not query for anything. The cost is ' +
            'that the type system stops telling you what an object can do, so the check moves to runtime.'
    },
    {
        setup: 'The planner keeps choosing a sequential scan although you know an index would be faster.',
        question: 'What is the purpose of database query hints?',
        a: 'To leave a comment explaining to readers what a query does',
        b: 'To tell the engine which rows it should expect the query to return',
        c: 'To override the plan the optimiser would otherwise have chosen',
        e: 'To specify the format in which the result should be returned',
        mmr: 175,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'A hint overrides the optimiser, and that is a decision frozen at the moment you wrote it. Expected ' +
            'rows are only an input to the choice of plan, while a hint is there to change the choice. Treat it ' +
            'as a last resort: the planner adapts as data volumes and statistics change and your hint does not, ' +
            'so a hint that helps today is a plan that cannot improve. Check for stale statistics before reaching ' +
            'for one.'
    },
    {
        setup: 'A sequence of four dependent async calls is nested four levels deep and hard to follow.',
        question: 'What is the difference between async/await and callbacks?',
        a: 'Async/await runs concurrently whereas callbacks always run in sequence',
        b: 'Callbacks propagate errors to the caller while async/await swallows them',
        c: 'Async/await expresses the same asynchrony in a sequential-looking form',
        e: 'Callbacks are more reliable because no promise machinery is involved',
        mmr: 165,
        tags: ["Concurrency & Async Programming"],
        explanation: 'The same asynchrony, written differently: nothing about concurrency changes, only the shape of the ' +
            'code and how errors travel. That second part is the practical win, since await lets ordinary try and ' +
            'catch work where callbacks need an error argument checked at every level. The first part, ' +
            'readability, is what the scenario is suffering from.'
    },
    {
        setup: 'A framework must treat certain classes differently and they share no behaviour.',
        question: 'What is the marker interface pattern?',
        a: 'A pattern for highlighting the currently selected interface element',
        b: 'An interface holding only constants that implementors inherit',
        c: 'An interface with no members, used purely to tag a type',
        e: 'A field on the class recording which category it belongs to',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The interface declares nothing and exists so code can test whether a type implements it, which puts ' +
            'the fact in the type system where the compiler can see it. An interface holding constants has ' +
            'members, so it is not a marker. Annotations or attributes have largely replaced markers because they ' +
            'carry parameters and a marker cannot.'
    },
    {
        setup: 'A brief network blip makes one request fail, and retrying it immediately succeeds.',
        question: 'What is the purpose of database connection retry logic?',
        a: 'To measure how long the database takes to accept a connection',
        b: 'To open a second connection whenever the first becomes slow',
        c: 'To retry a transient failure rather than surface it',
        e: 'To spread new connections across the available database replicas',
        mmr: 165,
        tags: ["Database & Data Persistence", "DevOps & Infrastructure"],
        explanation: 'Transient is the word that bounds it: retrying helps a blip and makes a genuine outage worse by ' +
            'adding load to something already struggling. That is why retries need backoff, a cap, and ideally a ' +
            'circuit breaker above them. That limit is the part people skip when they add a retry loop. Spreading ' +
            'connections across replicas is load balancing, which does not repeat a failed attempt.'
    },
    {
        setup: 'A deployment replaces pods and some in-flight requests return errors during the rollout.',
        question: 'What is the difference between graceful shutdown and forced shutdown?',
        a: 'A graceful shutdown completes sooner because nothing is waited on',
        b: 'A forced shutdown flushes buffers whereas a graceful one abandons them',
        c: 'A graceful shutdown finishes running work; a forced one stops now',
        e: 'A forced shutdown preserves in-memory state for the next start',
        mmr: 170,
        tags: ["DevOps & Infrastructure"],
        explanation: 'Stop taking new work, finish what is in hand, then exit, which is exactly what the scenario is ' +
            'missing. Finishing the work in hand is called draining. In practice this means handling the ' +
            'termination signal and failing readiness before liveness, so the platform stops routing before the ' +
            'process stops answering. A forced shutdown does not flush buffers or preserve in-memory state.'
    },
    {
        setup: 'Several specialised analysers each contribute partial results toward recognising a signal.',
        question: 'What is the blackboard pattern?',
        a: 'A pattern for presenting information on a shared team display',
        b: 'A pattern where components communicate through a central event bus',
        c: 'A shared store independent components read and write until solved',
        e: 'A region of memory two processes map so both can read it',
        mmr: 180,
        tags: ["Architecture & Design Patterns"],
        explanation: 'No component calls another; each watches the shared store, contributes what it can, and the solution ' +
            'accumulates. That suits problems with no known solution path, which is why it appears in speech and ' +
            'image recognition. It differs from an event bus in that the shared state persists rather than ' +
            'messages passing through.'
    },
    {
        setup: 'One runaway analytical query holds resources for twenty minutes and blocks other work.',
        question: 'What is the purpose of database statement timeout?',
        a: 'To limit how long a connection may sit idle before being closed',
        b: 'To bound the time a client waits for a connection from the pool',
        c: 'To cancel a query exceeding the limit instead of holding resources',
        e: 'To make the planner favour plans that complete inside the budget',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'A bound on execution converts an unbounded outage into one failed query. Note how it differs from ' +
            'its neighbours: an idle timeout closes unused connections and a connection timeout bounds the wait ' +
            'to obtain one, so a service that wants to stay responsive under database trouble usually sets all ' +
            'three.'
    },
    {
        setup: 'A computed dashboard total could be cached, and so could the pages the query reads.',
        question: 'What is the difference between application-level and database-level caching?',
        a: 'Application caching stores pages while database caching stores objects',
        b: 'Database caching must be invalidated manually and application caching not',
        c: 'One caches computed results, the other caches database pages',
        e: 'Database caching is distributed across nodes by default',
        mmr: 170,
        tags: ["Performance & Optimization", "Architecture & Design Patterns"],
        explanation: 'They sit at different distances from the work: an application cache holds the finished answer and ' +
            'avoids the round trip entirely, while a buffer cache holds pages and still requires the query to ' +
            'run. Saying that the application stores pages and the database stores objects swaps them. The ' +
            'application cache saves more and is the one that has to solve invalidation, which is why the saving ' +
            'is not free.'
    },
    {
        setup: 'A per-request identifier must be reachable deep in a call stack without threading it through every argument.',
        question: 'What is the thread-specific storage pattern?',
        a: 'A scheme for allocating each thread its own region of the heap',
        b: 'A pattern where each thread owns a private copy of the whole object',
        c: 'A variable that looks global but holds a distinct value per thread',
        e: 'A primitive threads use to coordinate access to a shared value',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Concurrency & Async Programming"],
        explanation: 'Global access with per-thread values, so nothing is shared and no locking is needed. The single ' +
            'access point is what defines the pattern: it can hold just an identifier, and a private copy of a ' +
            'whole object does not by itself give deep code a way to reach it. A primitive that coordinates ' +
            'access to a shared value solves a different problem. Two cautions: values must be cleared when a ' +
            'pooled thread is reused, or one request sees another\'s identifier, and the pattern does not survive ' +
            'asynchronous code that moves between threads mid-request.'
    },
    {
        setup: 'Nobody remembers to run maintenance and tables slowly bloat until queries degrade.',
        question: 'What is the purpose of database autovacuum?',
        a: 'To delete rows automatically once they pass a retention threshold',
        b: 'To defragment the physical files so the tables occupy fewer pages',
        c: 'To reclaim dead rows and refresh statistics in the background',
        e: 'To take scheduled backups without an administrator triggering them',
        mmr: 170,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The same work as a manual vacuum, triggered by thresholds rather than by a person, which is the ' +
            'point in the scenario. It frees dead rows for reuse and does not defragment the physical files. The ' +
            'failure to know about is autovacuum falling behind on a heavily updated table: it is tuned for a ' +
            'gentle background pace, and on a hot table that pace loses to the rate of dead rows.'
    },
    {
        setup: 'Loading fifty orders then reading each order\'s customer issues fifty-one queries.',
        question: 'What is the difference between the N+1 query problem and batch loading?',
        a: 'N+1 is the optimisation and batch loading the problem it replaces',
        b: 'Batch loading issues one query per row where N+1 issues one overall',
        c: 'N+1 queries once per row; batch loading fetches them all together',
        e: 'Batch loading is slower because the single query returns more data',
        mmr: 175,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'Fifty-one round trips become two, and the win is latency rather than data volume: each trip costs ' +
            'the network regardless of how little it returns. Calling N+1 the optimisation, or saying that batch ' +
            'loading issues one query per row, inverts the pair. The reason it happens so often is that lazy ' +
            'loading makes each individual query invisible at the call site.'
    },
    {
        setup: 'An upload must be validated, resized, watermarked and stored, each step independent.',
        question: 'What is the pipes and filters pattern?',
        a: 'A pattern for filtering unwanted records out of an incoming feed',
        b: 'A pattern where each stage decides which stage should run next',
        c: 'A chain of independent stages each transforming and passing data',
        e: 'A model where data flows continuously rather than in batches',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Each stage knows only its input and output, so stages can be reordered, reused and tested alone, and ' +
            'the pipeline is assembled from outside. A pattern where each stage decides what runs next describes ' +
            'Chain of Responsibility, where stages route; here nothing routes, everything flows through. Unix ' +
            'pipelines are the canonical example.'
    },
    {
        setup: 'You are configuring how many replicas must confirm a write before your code proceeds.',
        question: 'What is the purpose of database write concern?',
        a: 'To decide which validation rules apply before a write is accepted',
        b: 'To set the isolation level a writing transaction will run under',
        c: 'To state how many nodes must confirm a write before acknowledgement',
        e: 'To batch small writes together so the disk sees fewer operations',
        mmr: 175,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"],
        explanation: 'It is a durability dial: acknowledge from one node and you are fast and can lose the write if that ' +
            'node dies, require a majority and you are slower and survive a failure. The isolation level is a ' +
            'separate setting, about what concurrent transactions see of each other. This is the practical, ' +
            'per-operation face of the consistency trade rather than a property of the whole system.'
    },
    {
        setup: 'A row carries a number that increments on every update, and writes compare it before saving.',
        question: 'What is the difference between optimistic concurrency and version stamps?',
        a: 'They are competing strategies, and only one can be used at a time',
        b: 'Version stamps apply to rows while optimistic concurrency applies to tables',
        c: 'Optimistic concurrency is the strategy; a version stamp implements it',
        e: 'A version stamp holds a lock on the row until the write completes',
        mmr: 180,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'They are not alternatives at all, so calling them competing strategies is wrong: the strategy is to ' +
            'detect conflicts at write time, and a version stamp is the usual way to detect them. It is compared ' +
            'at save time and holds no lock on the row. A hash or a last-modified value can play the same role, ' +
            'and a counter is preferred because wall-clock times can collide or move backwards.'
    },
    {
        setup: 'A request arrives to start a job that is already running, and queueing it would be wrong.',
        question: 'What is the balking pattern?',
        a: 'A pattern that converts a failure into an exception for the caller',
        b: 'A pattern that blocks the caller until the object becomes ready',
        c: 'A call on an object in the wrong state returns at once, doing nothing',
        e: 'A wrapper that retries the call until the state allows it through',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Concurrency & Async Programming"],
        explanation: 'Returning immediately and doing nothing is the whole behaviour, and it suits requests that are ' +
            'pointless to repeat, such as starting an already-running job or saving an unchanged document. ' +
            'Blocking the caller until the object becomes ready is the guarded suspension pattern, the ' +
            'alternative response to the same situation: wait instead of decline.'
    },
    {
        setup: 'A read must decide whether it may return a value that a later failure could roll back.',
        question: 'What is the purpose of database read concern?',
        a: 'To decide which columns a given reader is permitted to retrieve',
        b: 'To set how long a read may run before the server cancels it',
        c: 'To state how current and durable a read result must be',
        e: 'To let the planner pick a cheaper plan when precision is unimportant',
        mmr: 175,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"],
        explanation: 'The read side of the same dial as write concern: you can accept whatever the local node has, or ' +
            'demand data acknowledged by a majority and therefore safe from rollback. Staleness is only half of ' +
            'it, and durability is the half the scenario turns on. How long a read may run before the server ' +
            'cancels it is a timeout, which is a separate setting.'
    },
    {
        setup: 'Two people open the same record in a web form and both save an hour later.',
        question: 'What is the difference between pessimistic offline lock and optimistic offline lock?',
        a: 'The pessimistic form is held in memory and the optimistic one in the database',
        b: 'An optimistic offline lock blocks other editors from opening the record',
        c: 'The pessimistic form reserves up front; the optimistic detects on save',
        e: 'An optimistic offline lock cannot fail, since nothing is ever contended',
        mmr: 185,
        tags: ["Architecture & Design Patterns", "Distributed Systems & Microservices", "Concurrency & Async Programming"],
        explanation: 'Offline means the lock spans several requests, which a database transaction cannot do, so the ' +
            'application has to hold it. Pessimistic tells the second person up front and needs an expiry, or a ' +
            'closed browser tab locks the record forever. Optimistic lets both work and disappoints one at save ' +
            'time, so it does not block other editors from opening the record.'
    },
    {
        setup: 'Requests must run in a controlled order rather than whenever each caller happens to arrive.',
        question: 'What is the scheduler pattern?',
        a: 'A component that stores upcoming events against dates and times',
        b: 'A pattern where each task decides for itself when it should run',
        c: 'A single object decides the order and timing in which requests run',
        e: 'A framework for declaring recurring jobs with a cron expression',
        mmr: 170,
        tags: ["Architecture & Design Patterns", "Concurrency & Async Programming"],
        explanation: 'One object owns the policy, so ordering rules live in a single place instead of being negotiated ' +
            'between callers. Do not confuse the pattern with the everyday meaning of the word: a framework for ' +
            'recurring jobs with a cron expression is a scheduler in the calendar sense and this is about ' +
            'controlling execution order in general.'
    },
    {
        setup: 'An order and its line items are edited together and locking each row separately is fiddly.',
        question: 'What is the purpose of database coarse-grained locks?',
        a: 'To take a lock whose boundaries the engine works out approximately',
        b: 'To hold a lock for a shorter time by narrowing what it covers',
        c: 'To cover a set of related objects with one lock',
        e: 'To raise throughput by letting more transactions run concurrently',
        mmr: 175,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'Locking the aggregate rather than each row means the group is protected as a unit and there is one ' +
            'lock to acquire and release. The cost is the opposite of raised throughput: coarser locks reduce ' +
            'concurrency, because a transaction interested in one line item now waits for the whole order.'
    },
    {
        setup: 'An UPDATE takes locks you never asked for, and elsewhere you write SELECT FOR UPDATE.',
        question: 'What is the difference between implicit and explicit locking?',
        a: 'Implicit locks are written by the developer and explicit ones inferred',
        b: 'Explicit locking happens inside a transaction and implicit outside one',
        c: 'Implicit locks come from the engine; explicit ones you request',
        e: 'Explicit locking is the safer choice in every situation',
        mmr: 170,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'Who asks is the difference. Implicit locks are why a plain UPDATE is already safe against a ' +
            'concurrent UPDATE, and explicit ones exist for the case the engine cannot infer: reading a row now ' +
            'with the intention of writing it later in the same transaction. An UPDATE inside a transaction takes ' +
            'its implicit locks too, so being in a transaction does not separate them. Saying that the developer ' +
            'writes the implicit locks reverses the terms.'
    }
];
exports.default = midLevelDeveloperQuestions;
