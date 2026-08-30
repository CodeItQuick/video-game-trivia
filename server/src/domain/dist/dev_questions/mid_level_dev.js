"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const midLevelDevQuestions = [
    {
        setup: 'Your team is choosing a datastore and someone asks what actually separates the two families.',
        question: 'What is the main difference between SQL and NoSQL databases?',
        a: 'SQL scales horizontally while NoSQL scales only vertically',
        b: 'NoSQL replaced SQL because relational joins proved too slow',
        c: 'SQL enforces a defined schema; NoSQL stores flexible structures',
        d: 'One needs the shape agreed up front, the other does not',
        e: 'SQL can model only tabular data, never documents or graphs',
        f: 'NoSQL engines have no concept of transactions or atomicity',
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
        d: 'To loosen coupling, which makes a unit easier to test',
        e: 'To guarantee every dependency is constructed exactly once',
        f: 'To manage the memory that long-lived dependencies occupy',
        mmr: 160,
        tags: ["Architecture & Design Patterns", "Testing & Quality Assurance"],
        explanation: 'The mechanism is that the class stops choosing its own collaborators, so whoever constructs it can ' +
            'pass a real one, a fake one, or a different implementation. Easier testing is the benefit most people name ' +
            'and it is a consequence rather than the definition, which is why it is the near miss. A container is one way ' +
            'to do the supplying and is not required: passing an argument is dependency injection.'
    },
    {
        setup: 'A colleague quotes SOLID in review and you want to be sure you agree on the first letter.',
        question: 'What does the SOLID principle "S" stand for?',
        a: 'Separation of Concerns, keeping layers independent of each other',
        b: 'Stable Dependencies, pointing dependencies toward things that change least',
        c: 'Single Responsibility, meaning one reason for a unit to change',
        d: 'Single Responsibility, meaning a class should do one job',
        e: 'Substitution, so a subtype works wherever its base type does',
        f: 'Segregation, so clients depend only on methods they use',
        mmr: 155,
        tags: ["Architecture & Design Patterns"],
        explanation: 'One reason to change is the original formulation and it is sharper than the popular paraphrase, ' +
            'because reasons to change are about who asks for the change rather than about how many things the code ' +
            'does. Doing one job is the near miss and is the version most people carry: it collapses as soon as you try ' +
            'to say how big a job is. Substitution and Segregation are the L and the I.'
    },
    {
        setup: 'A ticket asks you to add authorization to an endpoint that already checks a login.',
        question: 'What is the difference between authentication and authorization?',
        a: 'Authentication covers humans, authorization covers service accounts',
        b: 'Authorization runs first and authentication confirms it afterwards',
        c: 'Authentication establishes who you are; authorization what you may do',
        d: 'One proves identity, the other grants access rights',
        e: 'Authentication is handled by the app, authorization by the network',
        f: 'Authorization is simply authentication repeated on every request',
        mmr: 145,
        tags: ["API Design & Communication"],
        explanation: 'Identity first, then permission, and the order matters because you cannot decide what somebody may ' +
            'do until you know who they are. The near miss states the same split in fewer words. The confusion worth ' +
            'avoiding is treating a successful login as permission to reach everything, which is how endpoints end up ' +
            'protected by authentication alone.'
    },
    {
        setup: 'A function you return from another function still reads a variable that went out of scope.',
        question: 'What is a closure in JavaScript?',
        a: 'A function that has been frozen so its body cannot change',
        b: 'A function that runs immediately and discards its own scope',
        c: 'A function that keeps access to its outer scope after that returns',
        d: 'A function carrying the variables it was defined alongside',
        e: 'A block that seals its variables away from any outer function',
        f: 'A callback whose scope is rebound to whatever invokes it',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The outer function has returned and its variables are still reachable, because the inner function ' +
            'holds a live reference to that scope rather than a copy of the values. That distinction is what makes ' +
            'closures useful for state and what makes them a common source of surprise in loops. The near miss describes ' +
            'the same thing and implies copying, which is exactly the mental model that produces those surprises.'
    },
    {
        setup: 'A teammate calls a container a lightweight virtual machine and you are asked what it really provides.',
        question: 'What is the purpose of Docker containers?',
        a: 'To persist application data independently of the host filesystem',
        b: 'To emulate a full guest operating system on shared hardware',
        c: 'To package an app with its dependencies so it runs identically',
        d: 'To make the runtime environment travel with the application',
        e: 'To virtualise hardware so several kernels can share one machine',
        f: 'To compile application code ahead of a production release',
        mmr: 170,
        tags: ["DevOps & Infrastructure"],
        explanation: 'The value is that the environment ships with the code, so the thing you tested is the thing that ' +
            'runs. What it does not carry is its own operating system: containers share the host kernel, which is the ' +
            'whole difference from a virtual machine and the reason they start in milliseconds. The near miss says the ' +
            'same in terms of travel rather than of running identically.'
    },
    {
        setup: 'An architect cites CAP to justify a design and you want to state it precisely.',
        question: 'What is the CAP theorem in distributed systems?',
        a: 'A system can achieve consistency, availability and partition tolerance together',
        b: 'Consistency and availability are the same guarantee under different names',
        c: 'Under a partition you must choose between consistency and availability',
        d: 'Only two of consistency, availability and partition tolerance are attainable',
        e: 'Partition tolerance is optional for any system inside one datacentre',
        f: 'Consistency, Aggregation and Persistence, the three storage guarantees',
        mmr: 180,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'The theorem is conditional: the trade appears only while the network is partitioned, and the rest ' +
            'of the time a system can be both consistent and available. Pick any two is the famous phrasing and is the ' +
            'near miss here, because it implies a permanent three-way choice and invites teams to describe themselves as ' +
            'AP or CP as though partitions were always happening. Partition tolerance is not really optional either: ' +
            'networks fail inside datacentres too.'
    },
    {
        setup: 'You are designing an endpoint that updates part of a record and must choose a method.',
        question: 'What is the difference between PUT and PATCH HTTP methods?',
        a: 'PUT is cacheable by intermediaries whereas PATCH never is',
        b: 'PATCH transfers less data, so it is the faster of the two',
        c: 'PUT replaces the whole resource; PATCH applies a partial update',
        d: 'PUT needs the full representation, PATCH only the changed fields',
        e: 'PATCH is safe and repeatable, whereas PUT changes state each time',
        f: 'PATCH creates a resource if absent, while PUT only updates',
        mmr: 150,
        tags: ["API Design & Communication"],
        explanation: 'PUT means here is the resource, use this, so any field you omit is being set to absent. PATCH ' +
            'describes a change to apply. The near miss states the same rule from the payload side. The property people ' +
            'get backwards is idempotence: PUT is idempotent because sending it twice leaves the same state, while a ' +
            'PATCH that increments a counter is not.'
    },
    {
        setup: 'A pure function in a hot path is called repeatedly with the same handful of arguments.',
        question: 'What is memoization in programming?',
        a: 'Writing notes in code so future readers understand the intent',
        b: 'Keeping a value in memory rather than reading it from disk',
        c: 'Caching a function\'s result per input to avoid recomputing it',
        d: 'Storing the output of an expensive call for reuse',
        e: 'Reserving memory up front so allocation never blocks later',
        f: 'Compressing repeated data so it occupies less space',
        mmr: 165,
        tags: ["Performance & Optimization"],
        explanation: 'The result is keyed by the arguments, which is what separates memoization from caching in general ' +
            'and what makes it safe only for functions whose output depends on nothing else. The near miss omits the ' +
            'per-input part, and that is where the bugs come from: memoizing a function that reads a clock or a database ' +
            'returns yesterday\'s answer forever.'
    },
    {
        setup: 'Traffic has grown past what one application server can handle and you add a second.',
        question: 'What is the purpose of a load balancer?',
        a: 'To compress responses so each server transmits less data',
        b: 'To queue requests until a server has spare capacity for them',
        c: 'To spread incoming traffic across several servers behind it',
        d: 'To route each request to one of the available servers',
        e: 'To distribute queries evenly across the database replicas',
        f: 'To cap the CPU any single request is allowed to consume',
        mmr: 160,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"],
        explanation: 'Spreading the traffic is the job, and the part that makes it useful in practice is the health ' +
            'check: a balancer that keeps sending requests to a failing instance has turned one broken server into a ' +
            'fraction of all requests failing. The near miss describes the routing without the spreading. Database ' +
            'replicas are balanced too, by a different component in front of them.'
    },
    {
        setup: 'You have several independent async calls and must decide how to combine them.',
        question: 'What is the difference between Promise.all() and Promise.race()?',
        a: 'Promise.all() runs sequentially while Promise.race() runs in parallel',
        b: 'Promise.race() returns every result but orders them by completion',
        c: 'all() waits for every promise; race() settles on the first',
        d: 'One needs every promise to finish, the other only one',
        e: 'Promise.race() rejects unless all of its inputs eventually resolve',
        f: 'Promise.all() short-circuits on the first success rather than failure',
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
        d: 'To speed up reads at the cost of slower writes',
        e: 'To compress table data so that it occupies fewer pages',
        f: 'To enforce that the indexed column never contains duplicates',
        mmr: 155,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'An index is a separate structure the engine can walk to reach the rows it wants, rather than ' +
            'reading everything and discarding most of it. The near miss names the trade correctly and skips what the ' +
            'index actually is, which matters when you have to decide which columns to cover. Uniqueness is a constraint ' +
            'an index can enforce, not the reason indexes exist.'
    },
    {
        setup: 'Several parts of the UI need to update when one object changes, and you want them decoupled from it.',
        question: 'What is the Observer pattern?',
        a: 'A pattern that polls an object at intervals to detect changes',
        b: 'A pattern that logs every method call for later inspection',
        c: 'A subject notifies its registered dependents whenever its state changes',
        d: 'Objects subscribe to a source and are told when something happens',
        e: 'A pattern that records state changes so they can be replayed',
        f: 'A pattern routing events through a central broker between services',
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
        d: 'One is sent to the server automatically and the other is not',
        e: 'localStorage has no size limit, unlike the four-kilobyte cookie cap',
        f: 'Cookies cannot be read by JavaScript, which makes them inherently safer',
        mmr: 150,
        tags: ["API Design & Communication"],
        explanation: 'Automatic transmission is the property that decides the choice: anything in a cookie is added to ' +
            'every matching request whether you need it there or not, which costs bandwidth and is exactly what you want ' +
            'for a session identifier. The near miss states the same fact more briefly. HttpOnly cookies are the ones ' +
            'JavaScript cannot read, and that is a flag you set rather than a property of cookies.'
    },
    {
        setup: 'A bug appears only under load, and two requests read then write the same row.',
        question: 'What is a race condition?',
        a: 'When a process consumes CPU faster than the scheduler can allocate',
        b: 'When two requests arrive so close together that one is dropped',
        c: 'When the result depends on the timing of concurrent access to shared state',
        d: 'When execution order changes the outcome and nothing enforces it',
        e: 'When one thread is starved because another holds a lock too long',
        f: 'When threads compete for CPU time and the slower one finishes late',
        mmr: 175,
        tags: ["Concurrency & Async Programming"],
        explanation: 'Two ingredients are needed: shared state, and no ordering guarantee over the access to it. Remove ' +
            'either and the race disappears, which is why the two fixes are locking and not sharing. The near miss says ' +
            'the same without naming the shared state. Starvation is a different failure: there the order is enforced ' +
            'and someone never gets a turn.'
    },
    {
        setup: 'Every route in your service needs the same logging and authentication work done around it.',
        question: 'What is the purpose of middleware in web frameworks?',
        a: 'To sit between the application and its database connections',
        b: 'To translate between the protocols two different services speak',
        c: 'To process a request before and after the route handler',
        d: 'To intercept requests so cross-cutting work happens in one place',
        e: 'To handle authentication, which is the one concern it addresses',
        f: 'To compress responses before they are written to the socket',
        mmr: 160,
        tags: ["Architecture & Design Patterns", "API Design & Communication"],
        explanation: 'Middleware wraps the handler, so it sees the request on the way in and the response on the way ' +
            'out, and that both-sides property is what lets one function time a request or catch its errors. The near ' +
            'miss names the purpose and misses the after half. Authentication and compression are things middleware ' +
            'commonly does rather than what it is.'
    },
    {
        setup: 'You are designing a type that several classes will share and must choose the mechanism.',
        question: 'What is the difference between abstract classes and interfaces?',
        a: 'An abstract class can be instantiated directly whereas an interface cannot',
        b: 'Interfaces may declare fields and constructors, abstract classes may not',
        c: 'An abstract class can carry implementation; an interface states a contract',
        d: 'One can supply partial behaviour, the other only signatures',
        e: 'An abstract class may hold state, which interfaces traditionally cannot',
        f: 'Abstract classes exist only in languages that lack multiple inheritance',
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
        d: 'When a circular wait means no participant can ever continue',
        e: 'When threads run so slowly that the system appears to have stopped',
        f: 'When a process enters an infinite loop and never yields control',
        mmr: 180,
        tags: ["Concurrency & Async Programming"],
        explanation: 'Each participant is waiting for something another participant holds, so the cycle can never break ' +
            'on its own. The near miss names the cycle, which is the same condition stated more generally. The practical ' +
            'consequence is the standard prevention: acquire locks in a globally consistent order, and a cycle becomes ' +
            'impossible to form.'
    },
    {
        setup: 'Profiling shows a large share of request time spent opening database connections.',
        question: 'What is the purpose of connection pooling?',
        a: 'To group user sessions so they share one authenticated identity',
        b: 'To spread queries evenly across the available database replicas',
        c: 'To reuse open connections instead of paying setup cost per query',
        d: 'To keep a set of live connections ready for the next caller',
        e: 'To encrypt the channel between the application and its database',
        f: 'To cap the number of users allowed to query at once',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'Opening a connection costs a handshake and often authentication, and doing it per query wastes ' +
            'most of the request. The near miss describes the pool without naming what it saves. A pool also bounds ' +
            'concurrency as a side effect, which is why an undersized pool shows up as queuing that looks like a slow ' +
            'database rather than a slow application.'
    },
    {
        setup: 'Capacity is running out and you must decide between a bigger machine and more machines.',
        question: 'What is the difference between horizontal and vertical scaling?',
        a: 'Horizontal scaling works out cheaper than vertical at every size',
        b: 'Vertical scaling distributes load while horizontal concentrates it',
        c: 'Horizontal adds more machines; vertical makes one machine bigger',
        d: 'One scales out across servers, the other scales up',
        e: 'Vertical scaling means adding read replicas behind the primary',
        f: 'Horizontal scaling is possible only on cloud infrastructure',
        mmr: 160,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"],
        explanation: 'Out versus up, and the real difference is what each demands of the software: vertical needs ' +
            'nothing and runs into a ceiling, horizontal has no ceiling and requires the application to tolerate many ' +
            'instances. That is why stateless design and horizontal scaling are usually discussed together. Cost does ' +
            'not favour one uniformly, which makes the first answer the confident wrong one.'
    },
    {
        setup: 'A search box fires a request on every keystroke and your API is being hammered.',
        question: 'What is the purpose of debouncing in JavaScript?',
        a: 'To retry a failed handler until it eventually completes successfully',
        b: 'To guarantee a function runs at most once per fixed interval',
        c: 'To delay a call until the triggering activity has stopped',
        d: 'To collapse a burst of events down to a single call',
        e: 'To release memory held by handlers that fired too frequently',
        f: 'To catch errors thrown inside asynchronous event handlers',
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
        d: 'A sidecar proxy taking over networking concerns for each service',
        e: 'A dashboard aggregating health and latency data across the services',
        f: 'An algorithm deciding which replica should receive the next request',
        mmr: 185,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"],
        explanation: 'The point is that retries, transport security and tracing move out of application code, so the ' +
            'behaviour is consistent and changing it does not mean redeploying every service. The near miss names the ' +
            'usual implementation, a sidecar per service, which is how most meshes do it rather than what a mesh is. ' +
            'Service discovery and dashboards are pieces a mesh typically includes.'
    },
    {
        setup: 'Two users edit the same record and you must decide how the conflict is handled.',
        question: 'What is the difference between optimistic and pessimistic locking?',
        a: 'Optimistic locking uses row locks while pessimistic uses table locks',
        b: 'Pessimistic locking detects conflicts after the transaction commits',
        c: 'Optimistic detects conflict at commit; pessimistic prevents it by locking',
        d: 'One assumes conflicts are rare, the other assumes they are likely',
        e: 'Pessimistic locking applies to databases and never to in-memory state',
        f: 'Optimistic locking removes the possibility of a conflict entirely',
        mmr: 175,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'Optimistic locking takes no lock at all: it reads a version, and refuses the write if the version ' +
            'moved underneath it. That is why it needs a retry path and why it wins when conflicts are rare. The near ' +
            'miss names the assumption behind each rather than the mechanism, which is the part that decides what your ' +
            'code has to handle.'
    },
    {
        setup: 'You want one public entry point in front of several internal services.',
        question: 'What is the purpose of a reverse proxy?',
        a: 'To let internal clients reach the internet through one exit point',
        b: 'To rewrite responses so the client cannot tell which server replied',
        c: 'To sit in front of servers and forward client requests to them',
        d: 'To act as the single entry point for traffic reaching the backend',
        e: 'To terminate TLS, which is the only role it usefully performs',
        f: 'To inspect requests and block the ones that look malicious',
        mmr: 165,
        tags: ["DevOps & Infrastructure", "Distributed Systems & Microservices"],
        explanation: 'Reverse is the operative word: a forward proxy acts for the client reaching out, a reverse proxy ' +
            'acts for the servers being reached. Once it is there it can also terminate TLS, cache, route by path and ' +
            'balance load, which is why those often get given as the definition. The near miss says entry point, which ' +
            'is true and does not distinguish it from a gateway or a balancer.'
    },
    {
        setup: 'A configuration object is needed in many places and someone proposes a Singleton.',
        question: 'What is the Singleton pattern?',
        a: 'A pattern for classes that expose exactly one public method',
        b: 'A pattern creating a fresh instance each time one is requested',
        c: 'A pattern restricting a class to one instance with global access',
        d: 'A pattern ensuring only one object of that type ever exists',
        e: 'A pattern giving each thread its own private instance to use',
        f: 'A pattern that pools instances and hands out whichever is free',
        mmr: 160,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Two properties, and the second is the one that causes trouble: global access means any code can ' +
            'reach it, so dependencies stop appearing in constructors and tests cannot substitute it. The near miss ' +
            'gives only the single-instance half, which is the harmless part. If you need exactly one instance, ' +
            'constructing it once and injecting it gets you that without the global reach.'
    },
    {
        setup: 'A write succeeds on one replica and a read against another still returns the old value.',
        question: 'What is eventual consistency in distributed systems?',
        a: 'Every node reflects a write the instant that write is acknowledged',
        b: 'Reads return the latest value provided they go to the primary',
        c: 'Replicas converge on the same value once updates stop arriving',
        d: 'Nodes agree in time, but a read may be stale meanwhile',
        e: 'Consistency is abandoned entirely in favour of availability',
        f: 'Writes are ordered globally so no replica can ever disagree',
        mmr: 180,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'The guarantee is convergence given a pause in writes, which is weaker than it first sounds: on a ' +
            'system that never stops being written to, there is no moment at which every replica is guaranteed to ' +
            'agree. The near miss captures the staleness and softens the condition. What the model does not do is ' +
            'abandon consistency, and designing as though it did produces bugs the model would have let you avoid.'
    },
    {
        setup: 'Users far from your datacentre report that images and scripts load slowly.',
        question: 'What is the purpose of a Content Delivery Network (CDN)?',
        a: 'To replicate the database across several geographic regions',
        b: 'To route each user to whichever origin server is least busy',
        c: 'To serve content from edge locations near the requesting user',
        d: 'To cache assets geographically so the round trip is shorter',
        e: 'To compress and resize images automatically before delivery',
        f: 'To keep user sessions available across multiple regions',
        mmr: 155,
        tags: ["Performance & Optimization", "DevOps & Infrastructure"],
        explanation: 'Distance costs time that no amount of server capacity recovers, so the fix is to put a copy ' +
            'closer to the user. The near miss says the same thing in terms of caching. The limit worth knowing is that ' +
            'this helps content that can be shared between users, and personalised responses either miss the cache or ' +
            'need care to avoid serving one user another user\'s page.'
    },
    {
        setup: 'You are told a service must be stateless before it can run behind an autoscaler.',
        question: 'What is the difference between stateful and stateless applications?',
        a: 'Stateful instances can be added and removed more freely',
        b: 'Stateless services keep their state in memory rather than on disk',
        c: 'Stateful keeps client context between requests; stateless keeps none',
        d: 'One remembers previous interactions, the other treats each request alone',
        e: 'Stateless applications cannot be scaled out across many instances',
        f: 'Stateful applications are barred from using an external database',
        mmr: 165,
        tags: ["Architecture & Design Patterns", "Distributed Systems & Microservices"],
        explanation: 'Stateless does not mean there is no state, it means the instance does not hold it, so any instance ' +
            'can serve any request and losing one costs nothing. The state moved to a database or a cache. The near miss ' +
            'describes the behaviour without that relocation, which is the part that makes autoscaling and rolling ' +
            'deploys safe.'
    },
    {
        setup: 'A caller needs one of several concrete implementations and you want it not to name them.',
        question: 'What is the Factory pattern?',
        a: 'A pattern that pools objects so instances can be reused',
        b: 'A pattern that guarantees one shared instance for the whole process',
        c: 'A pattern creating objects without the caller naming the concrete class',
        d: 'A pattern that hands object construction off somewhere else',
        e: 'A pattern that builds a complex object one step at a time',
        f: 'A pattern restricted to classes whose names end in Factory',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The caller asks for a thing that satisfies an interface and never mentions which implementation, ' +
            'so adding a new one does not change the calling code. The near miss says construction moves elsewhere, ' +
            'which is true of several patterns and does not name the benefit. Building an object step by step is the ' +
            'Builder, which is the pattern most often confused with this one.'
    },
    {
        setup: 'One service must trigger work in another and should not wait for it to finish.',
        question: 'What is the purpose of message queues?',
        a: 'To order database queries so the engine executes them efficiently',
        b: 'To retry failed requests until the receiving service accepts them',
        c: 'To let services communicate asynchronously without waiting on each other',
        d: 'To decouple sender from receiver by buffering messages between them',
        e: 'To keep a permanent, searchable record of application logs',
        f: 'To compress payloads before they travel between two services',
        mmr: 175,
        tags: ["Distributed Systems & Microservices", "Concurrency & Async Programming"],
        explanation: 'The sender finishes when the message is accepted, so the receiver can be slow, restarting or ' +
            'briefly absent without the sender failing. The near miss names the buffering, which is the mechanism ' +
            'delivering that independence. What you buy in exchange is that the work now happens later and possibly ' +
            'more than once, so consumers have to tolerate duplicates.'
    },
    {
        setup: 'You are choosing between a signed token and a server-side session for your API.',
        question: 'What is the difference between authentication tokens and session cookies?',
        a: 'Tokens are stored server-side while cookies live in the browser',
        b: 'Cookies are encrypted by the browser whereas tokens travel in plain text',
        c: 'Tokens carry their own state; sessions need the server to remember',
        d: 'One of the two works across domains without server-side session storage',
        e: 'Cookies always expire sooner than a token of the same age',
        f: 'A token cannot be revoked once it has been issued',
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
        d: 'A pattern letting the caller supply the behaviour it wants',
        e: 'A pattern that sequences algorithms so each feeds the next',
        f: 'A pattern that creates algorithm instances on demand from a registry',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'One interface, several implementations, chosen when the code runs rather than when it is written, ' +
            'which is what replaces a growing conditional with a lookup. The near miss says the caller supplies the ' +
            'behaviour and describes the usual usage rather than the structure. In a language with first-class ' +
            'functions the whole pattern is often just a function parameter.'
    },
    {
        setup: 'The same customer address is copied into three tables and they have started to disagree.',
        question: 'What is the purpose of database normalization?',
        a: 'To rescale numeric columns so they share a common range',
        b: 'To split large tables so each one fits inside a single page',
        c: 'To organise data so each fact lives in exactly one place',
        d: 'To remove duplication by decomposing tables into related ones',
        e: 'To reduce the number of joins a typical query has to perform',
        f: 'To shrink the physical size the tables occupy on disk',
        mmr: 160,
        tags: ["Database & Data Persistence"],
        explanation: 'One fact, one place, so an update cannot leave two copies disagreeing. The near miss names the ' +
            'technique and not the guarantee. Note the direction of the trade: normalising adds joins rather than ' +
            'removing them, and denormalising deliberately reintroduces duplication to avoid those joins, accepting the ' +
            'update problem in exchange.'
    },
    {
        setup: 'A payment provider needs to tell your system when a charge settles, and polling is wasteful.',
        question: 'What is a webhook?',
        a: 'An endpoint your application polls on a fixed schedule for updates',
        b: 'A long-lived connection the client holds open awaiting server messages',
        c: 'An HTTP callback the provider sends you on each event',
        d: 'A request pushed to your URL rather than one you fetch',
        e: 'A database trigger that fires an HTTP request on row changes',
        f: 'A scheduled job that calls a remote API at set intervals',
        mmr: 155,
        tags: ["API Design & Communication"],
        explanation: 'The direction is inverted: you publish a URL and the provider calls you, so you learn about the ' +
            'event when it happens instead of asking repeatedly. The near miss states the inversion without the ' +
            'triggering event. The consequences are that your endpoint must be publicly reachable, must verify the ' +
            'sender, and must tolerate the same event arriving twice.'
    },
    {
        setup: 'You copy an object, change a nested field on the copy, and the original changes too.',
        question: 'What is the difference between shallow copy and deep copy?',
        a: 'Shallow copy duplicates primitives while deep copy duplicates only references',
        b: 'A deep copy is produced automatically whenever an object is assigned',
        c: 'Shallow shares the nested objects; deep clones them all the way down',
        d: 'One copies the top level only, the other copies everything',
        e: 'A deep copy uses more memory but is otherwise identical in behaviour',
        f: 'A shallow copy writes its changes back into the original object',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'A shallow copy duplicates the outer object and copies the references inside it, so both objects ' +
            'point at the same nested values and a change through one is visible through the other. That is precisely ' +
            'the surprise in the scenario. The near miss says top level versus everything, which is the same rule ' +
            'without naming the sharing that causes the bug.'
    },
    {
        setup: 'An order and its stock decrement must both happen, or neither.',
        question: 'What is the purpose of database transactions?',
        a: 'To record an audit trail of every change made to the data',
        b: 'To batch several statements so they travel in one round trip',
        c: 'To make a group of operations succeed or fail as one unit',
        d: 'To keep grouped operations atomic rather than partially applied',
        e: 'To reduce the time a long-running query holds the connection',
        f: 'To lock every table involved until the last statement finishes',
        mmr: 170,
        tags: ["Database & Data Persistence"],
        explanation: 'All or nothing is the guarantee, and it is what stops a crash between two statements leaving an ' +
            'order with no stock decrement. The near miss names atomicity, which is one of the four properties a ' +
            'transaction gives you alongside consistency, isolation and durability. Locking is a mechanism the engine ' +
            'may use to deliver isolation, not the purpose, and holding locks for the whole transaction is a cost to ' +
            'keep short rather than a goal.'
    },
    {
        setup: 'A third-party library exposes an interface your code cannot call directly.',
        question: 'What is the Adapter pattern?',
        a: 'A pattern that adds behaviour by wrapping an object of the same type',
        b: 'A pattern that gives a simplified front door to a complex subsystem',
        c: 'A pattern letting two incompatible interfaces work together via translation',
        d: 'A wrapper converting one interface into the one a client expects',
        e: 'A pattern that separates an abstraction from its implementation',
        f: 'A pattern that stands in for an object to control access to it',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The adapter exists because two things that should fit do not, and it translates between them ' +
            'without either side changing. The near miss says the same from the client\'s point of view. It is worth ' +
            'separating from its neighbours: a Decorator keeps the same interface and adds behaviour, a Facade ' +
            'simplifies a subsystem, and a Proxy keeps the interface and controls access.'
    },
    {
        setup: 'A downstream service is timing out and every call to it now ties up one of your threads.',
        question: 'What is the purpose of circuit breakers in microservices?',
        a: 'To retry a failing call until the downstream service recovers',
        b: 'To cap how many requests each client may send in a window',
        c: 'To stop calling a failing dependency and contain the failure',
        d: 'To fail fast rather than queue behind an unhealthy service',
        e: 'To restart a service automatically once its health check fails',
        f: 'To shift traffic onto whichever replica is currently least loaded',
        mmr: 185,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'After enough failures the breaker opens and calls fail immediately without touching the network, ' +
            'which protects you from exhausting threads and protects the struggling dependency from the load. It also ' +
            'gives the dependency room to recover, which retrying takes away. The near miss names failing fast, which ' +
            'is the effect. Retrying is the behaviour a breaker exists to interrupt.'
    },
    {
        setup: 'You are storing user passwords and must choose how to protect them.',
        question: 'What is the difference between encryption and hashing?',
        a: 'Encryption needs a key whereas hashing needs a certificate',
        b: 'Hashing protects data in transit and encryption protects it at rest',
        c: 'Encryption can be reversed with the key; hashing cannot be reversed',
        d: 'One is designed to be undone, the other deliberately is not',
        e: 'Hashing is the stronger of the two and should be preferred',
        f: 'Encryption is the correct way to store a user\'s password',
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
        d: 'A way to add responsibilities without subclassing the original',
        e: 'A pattern that hides a subsystem behind one simplified interface',
        f: 'A pattern converting an interface into a different expected one',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Sharing the interface is what makes decorators stackable: each one wraps the last and callers ' +
            'cannot tell how many are there. The near miss names the benefit, avoiding subclassing, without the ' +
            'property that delivers it. Do not confuse it with the language feature of the same name, which is ' +
            'annotation syntax and a different thing entirely.'
    },
    {
        setup: 'Your in-memory cache has reached its size limit and must make room for a new entry.',
        question: 'What is the purpose of caching strategies like LRU?',
        a: 'To decide how long an entry stays valid before it is refetched',
        b: 'To choose which of several caches a given key should live in',
        c: 'To decide which entry to discard once the cache is full',
        d: 'To evict on a rule rather than clearing the whole cache',
        e: 'To compress cached values so more of them fit in memory',
        f: 'To keep the cache consistent with the database behind it',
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
        d: 'One waits for the replica, the other carries on immediately',
        e: 'Asynchronous replication is the more reliable of the two options',
        f: 'Synchronous replication consumes less bandwidth between the nodes',
        mmr: 175,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"],
        explanation: 'Synchronous buys durability with latency: nothing is acknowledged until a second node has it, so ' +
            'losing the primary loses nothing, and every write pays the round trip. Asynchronous reverses both. The near ' +
            'miss states the mechanism without the consequence, and the consequence is the decision: how much recent ' +
            'data you can afford to lose.'
    },
    {
        setup: 'You need an undo feature, and each user action must be recorded so it can be reversed.',
        question: 'What is the Command pattern?',
        a: 'A pattern for parsing arguments passed on the command line',
        b: 'A pattern that separates read operations from write operations',
        c: 'A request wrapped as an object, storable and undoable',
        d: 'Turning an action into an object the caller can pass around',
        e: 'A pattern that hands work to the next handler in a chain',
        f: 'A pattern that selects between interchangeable algorithms at runtime',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Once an action is an object rather than a call, it can be stored, queued, logged and reversed, ' +
            'which is what makes undo and job queues fall out of the same idea. The near miss names the transformation ' +
            'without what it buys. Separating reads from writes is CQRS, which is a related idea at architecture scale.'
    },
    {
        setup: 'One client is issuing thousands of requests a minute and degrading the service for others.',
        question: 'What is the purpose of rate limiting?',
        a: 'To cap the size of any single payload a client may upload',
        b: 'To slow every request equally so the server is never saturated',
        c: 'To bound how many requests a client may make per window',
        d: 'To enforce a per-client quota over a period of time',
        e: 'To block distributed attacks, which is the threat it exists for',
        f: 'To reduce hosting cost by serving fewer requests overall',
        mmr: 165,
        tags: ["API Design & Communication", "Performance & Optimization"],
        explanation: 'Per client and per window are both load-bearing: a global cap would punish everyone for one ' +
            'caller, and a cap with no time dimension is just a total. The near miss says the same thing as a quota. ' +
            'Rate limiting helps against abuse and is not primarily an attack defence, since a distributed attack ' +
            'arrives from many clients each staying under the limit.'
    },
    {
        setup: 'You are writing a unit test and need to stand in for a collaborator.',
        question: 'What is the difference between mocking and stubbing in testing?',
        a: 'A mock replaces a dependency while a stub replaces the unit itself',
        b: 'Stubs are written by hand whereas mocks are always generated',
        c: 'Mocks assert how they were called; stubs just return canned values',
        d: 'One verifies the interaction, the other only supplies data',
        e: 'Stubs belong in unit tests and mocks in integration tests',
        f: 'A mock records calls but can never itself fail a test',
        mmr: 170,
        tags: ["Testing & Quality Assurance"],
        explanation: 'A stub answers questions so the code under test can run; a mock additionally has expectations and ' +
            'can fail the test on its own. The near miss states the same split briefly. The practical consequence is ' +
            'coupling: a mock asserting an exact call sequence pins the implementation, so a refactor that changes ' +
            'nothing observable still breaks the test.'
    },
    {
        setup: 'Your domain code is full of query strings and you want the storage details out of it.',
        question: 'What is the Repository pattern?',
        a: 'A pattern for organising source files across version-controlled projects',
        b: 'A pattern that maps object fields onto database columns automatically',
        c: 'A collection-like abstraction sitting between the domain and its storage',
        d: 'A layer hiding how and where the data is actually persisted',
        e: 'A pool that hands out database connections to the domain layer',
        f: 'A unit of work that batches writes into a single transaction',
        mmr: 165,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"],
        explanation: 'Collection-like is the useful half: the domain asks for objects as though from an in-memory ' +
            'collection, and where they come from is not its business. The near miss names the hiding without that ' +
            'shape, and the shape is what keeps the interface from becoming a thin wrapper over SQL. Object-relational ' +
            'mapping and unit of work are neighbours a repository is often built on.'
    },
    {
        setup: 'A release must be reversible within seconds if anything goes wrong.',
        question: 'What is the purpose of Blue-Green deployment?',
        a: 'To split traffic between versions so each can be measured',
        b: 'To deploy to staging and production from the same pipeline run',
        c: 'To keep two identical environments and switch traffic between them',
        d: 'To make rollback a traffic switch rather than a redeploy',
        e: 'To expose a new release to a small share of real users',
        f: 'To spread load across two environments running at the same time',
        mmr: 175,
        tags: ["DevOps & Infrastructure"],
        explanation: 'Two complete environments, one live, and the release is a switch, so going back is another switch ' +
            'rather than a rebuild. The near miss names exactly why you would want it. Do not confuse it with canary ' +
            'releasing, which sends a slice of real traffic to the new version to measure it, and with A/B testing, ' +
            'which runs both to compare outcomes.'
    },
    {
        setup: 'Mobile clients complain that every screen needs three calls and returns fields they discard.',
        question: 'What is the difference between REST and GraphQL?',
        a: 'REST returns JSON whereas GraphQL returns its own binary format',
        b: 'GraphQL requires fewer round trips because it caches more aggressively',
        c: 'REST exposes fixed endpoints; GraphQL lets the client shape the response',
        d: 'One has many endpoints, the other has one that takes queries',
        e: 'GraphQL can only be served on top of a relational database',
        f: 'REST is unable to represent nested or related resources',
        mmr: 170,
        tags: ["API Design & Communication"],
        explanation: 'The client describing what it wants is the difference, and it is what removes both the ' +
            'over-fetching and the multiple round trips in the scenario. The near miss describes the surface shape that ' +
            'results. What you give up is the easy caching that fixed URLs provide, and you take on the risk of a ' +
            'client requesting something expensive.'
    },
    {
        setup: 'You want to add access checks and lazy loading in front of an existing object.',
        question: 'What is the Proxy pattern?',
        a: 'A pattern that adapts one interface into a different expected one',
        b: 'A pattern that presents a simple face over a complex subsystem',
        c: 'A stand-in with the same interface that controls access to the real object',
        d: 'An intermediary the caller talks to instead of the real thing',
        e: 'A wrapper that adds behaviour around the object it decorates',
        f: 'A pattern that creates the real object only once it is needed',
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
        d: 'To partition data horizontally so no single database holds it all',
        e: 'To compress table files so the database occupies less disk',
        f: 'To place a replica in each region so reads stay local',
        mmr: 180,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"],
        explanation: 'Each shard holds a slice of the rows, so capacity grows with the number of shards, which ' +
            'replication cannot do because every replica holds everything. The near miss says the same in the ' +
            'partitioning vocabulary. The cost is the shard key: queries that do not include it must ask every shard, ' +
            'and cross-shard joins and transactions become hard or unavailable.'
    },
    {
        setup: 'A client times out mid-request, retries, and you must ensure it is not charged twice.',
        question: 'What is idempotency in API design?',
        a: 'An endpoint that returns its response in a consistent schema',
        b: 'An endpoint that never changes any state on the server',
        c: 'An operation leaving the same state however often it runs',
        d: 'An operation that is safe to retry after an uncertain failure',
        e: 'An operation guaranteed to complete within a fixed time budget',
        f: 'An endpoint that keeps no session state between two requests',
        mmr: 175,
        tags: ["API Design & Communication"],
        explanation: 'One call or five leave the same state, which is what makes retrying safe when the client cannot ' +
            'tell whether the first attempt landed. The near miss names the reason you want it. Idempotent is not the ' +
            'same as read-only: a delete changes state and is idempotent, because deleting twice leaves the same result.'
    },
    {
        setup: 'A request may be handled by any of several processors and you do not want the caller choosing.',
        question: 'What is the Chain of Responsibility pattern?',
        a: 'A pattern assigning each module a single owner accountable for it',
        b: 'A pattern where each handler transforms output for the next one',
        c: 'A request passes along handlers until one of them handles it',
        d: 'Each handler gets a chance to deal with the request',
        e: 'A pattern that stores pending requests until a worker is free',
        f: 'A pattern notifying every registered listener of the same event',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The chain stops at the first handler that takes the request, so the sender does not know which ' +
            'one will and handlers can be reordered or added freely. The near miss omits the stopping, which is the ' +
            'part that separates it from the Observer, where every listener is notified. A pipeline where each stage ' +
            'feeds the next is a different arrangement, since there nothing terminates early.'
    },
    {
        setup: 'Several reports repeat the same complex join and you want one definition of it.',
        question: 'What is the purpose of database views?',
        a: 'To render the schema graphically so relationships can be inspected',
        b: 'To store a physical copy of query results refreshed on a schedule',
        c: 'To expose a stored query as though it were a table',
        d: 'To give callers a virtual table defined by a query',
        e: 'To take a consistent snapshot of tables for backup purposes',
        f: 'To let the planner index the columns a query touches most',
        mmr: 160,
        tags: ["Database & Data Persistence"],
        explanation: 'A view is a saved query wearing the shape of a table, so it runs when queried and stores no rows ' +
            'of its own. The near miss states the same as a virtual table. The option describing a stored, refreshed ' +
            'copy is a materialised view, which is the genuinely different thing: it trades freshness for speed and ' +
            'does occupy disk.'
    },
    {
        setup: 'You are choosing a transport for a live video stream where late packets are useless.',
        question: 'What is the difference between TCP and UDP?',
        a: 'TCP carries binary payloads whereas UDP carries only text',
        b: 'UDP retransmits lost packets, but does so out of order',
        c: 'TCP is connection-oriented and reliable; UDP sends without guarantees',
        d: 'One acknowledges every segment, the other fires and forgets',
        e: 'UDP encrypts its payload by default, which TCP leaves to the application',
        f: 'TCP consumes less bandwidth because it compresses its headers',
        mmr: 165,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'TCP guarantees delivery and order and pays with handshakes, acknowledgements and head-of-line ' +
            'blocking; UDP guarantees nothing and is therefore fast and lossy. The near miss states the mechanism. For ' +
            'live media the guarantee is a liability: a retransmitted frame arrives after the moment it belonged to, so ' +
            'dropping it is the better outcome.'
    },
    {
        setup: 'Three report generators share the same overall sequence and differ only in two steps.',
        question: 'What is the Template Method pattern?',
        a: 'A pattern that renders documents by substituting values into placeholders',
        b: 'A pattern that generates concrete classes from a shared prototype',
        c: 'A base class fixes the algorithm skeleton; subclasses fill in steps',
        d: 'The order of the steps is fixed, but each step is overridable',
        e: 'A pattern that defers instantiation of a product to its subclasses',
        f: 'A pattern that swaps whole algorithms behind a common interface',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The parent owns the order and the child owns the steps, which is exactly the shape in the ' +
            'scenario. The near miss says the same thing from the subclass side. Compare Strategy, which swaps the ' +
            'whole algorithm and uses composition: Template Method uses inheritance, so it is more rigid and cheaper ' +
            'when the sequence genuinely never varies.'
    },
    {
        setup: 'A team proposes moving business rules into the database so every client shares them.',
        question: 'What is the purpose of database stored procedures?',
        a: 'To keep a permanent archive of the statements the database ran',
        b: 'To cache the result of a query so repeat calls avoid recomputation',
        c: 'To run precompiled SQL on the server rather than from the client',
        d: 'To put logic next to the data instead of in the application',
        e: 'To schedule maintenance jobs such as backups and index rebuilds',
        f: 'To let the planner choose an index the query would otherwise miss',
        mmr: 165,
        tags: ["Database & Data Persistence"],
        explanation: 'Logic runs where the data is, so a batch of work costs one round trip instead of many, and every ' +
            'client gets the same rules. The near miss names the placement rather than the execution. The costs are ' +
            'worth stating with the benefits: procedures are harder to version, test and review than application code, ' +
            'which is why the practice fell out of fashion rather than being disproved.'
    },
    {
        setup: 'You need one class to reuse behaviour from another and are choosing how to connect them.',
        question: 'What is the difference between composition and inheritance?',
        a: 'Composition is resolved at compile time and inheritance at runtime',
        b: 'Inheritance couples objects loosely, composition couples them tightly',
        c: 'Composition assembles behaviour from parts; inheritance derives it from a parent',
        d: 'One models has-a relationships, the other models is-a',
        e: 'Inheritance is the more flexible of the two under changing requirements',
        f: 'Composition always results in fewer lines of code overall',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Composition holds a reference and delegates, so what it uses can change at runtime and the ' +
            'coupling is to an interface. Inheritance fixes the relationship at compile time and exposes the parent\'s ' +
            'internals to the child. The near miss gives the has-a and is-a shorthand, which is the memorable version ' +
            'and does not say why one is more flexible. Composition usually costs more lines, not fewer.'
    },
    {
        setup: 'An order object behaves differently when draft, paid or shipped, and the conditionals are spreading.',
        question: 'What is the State pattern?',
        a: 'A pattern that stores application state in one central immutable store',
        b: 'A pattern that snapshots an object so its state can be restored',
        c: 'An object delegates to a state object, so behaviour changes with state',
        d: 'The same call does different things depending on current state',
        e: 'A pattern giving each thread its own copy of the shared state',
        f: 'A pattern that swaps algorithms chosen by the caller, not by state',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Each state becomes an object holding the behaviour for that state, so the conditionals disappear ' +
            'into the type and adding a state means adding a class. The near miss describes the visible effect. ' +
            'Structurally this is nearly identical to Strategy, and the difference is who chooses: in State the object ' +
            'transitions itself, in Strategy the caller supplies the behaviour.'
    },
    {
        setup: 'You need to change a response shape that existing mobile clients already depend on.',
        question: 'What is the purpose of API versioning?',
        a: 'To record which clients called which endpoints over time',
        b: 'To let the server pick the newest implementation for every caller',
        c: 'To keep existing clients working while the API continues to change',
        d: 'To let old and new consumers be served together',
        e: 'To signal that certain endpoints are scheduled for removal',
        f: 'To improve throughput by routing versions to separate hosts',
        mmr: 160,
        tags: ["API Design & Communication"],
        explanation: 'You cannot make every client upgrade at once, especially a mobile one, so the old contract has to ' +
            'keep working while a new one exists. The near miss states the same in terms of serving both. The cost is ' +
            'that every version is code you maintain, which is why additive changes that need no new version are worth ' +
            'preferring where they are possible.'
    },
    {
        setup: 'A tester is writing cases without reading the implementation, and you are asked what that is called.',
        question: 'What is the difference between white-box and black-box testing?',
        a: 'White-box testing is automated whereas black-box testing is manual',
        b: 'Black-box testing runs before release and white-box afterwards',
        c: 'White-box tests against the internals; black-box tests only observable behaviour',
        d: 'One requires knowledge of the code, the other does not',
        e: 'White-box tests run faster because they skip the user interface',
        f: 'Black-box testing finds more defects per hour of effort spent',
        mmr: 165,
        tags: ["Testing & Quality Assurance"],
        explanation: 'The difference is what the test is allowed to know, not how it is run, so either can be automated ' +
            'or manual. The near miss states it as knowledge of the code. The trade is real: white-box can target ' +
            'specific branches and breaks when the internals change, while black-box survives refactoring and cannot ' +
            'tell you which path went untested.'
    },
    {
        setup: 'You must add several new operations across a fixed set of node types in a syntax tree.',
        question: 'What is the Visitor pattern?',
        a: 'A pattern for recording which users reached which parts of a system',
        b: 'A pattern giving a uniform way to walk a collection of elements',
        c: 'A pattern moving operations into a visitor, leaving classes untouched',
        d: 'Behaviour lives outside the objects the behaviour acts upon',
        e: 'A pattern that caches traversal results to avoid rewalking a structure',
        f: 'A pattern that exposes elements one at a time without revealing storage',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Adding an operation means adding one visitor rather than editing every node class, which is ' +
            'exactly right when the set of types is stable and the set of operations keeps growing. The trade runs the ' +
            'other way too: adding a node type means touching every visitor, so the pattern is a poor fit where types ' +
            'change often. The near miss names the placement without that trade.'
    },
    {
        setup: 'Every update to an orders table must also write an audit row, whatever wrote the order.',
        question: 'What is the purpose of database triggers?',
        a: 'To start a maintenance task when the server reaches a load threshold',
        b: 'To reject a statement whose syntax the parser cannot understand',
        c: 'To run code automatically in response to inserts, updates or deletes',
        d: 'To fire logic off a data change without the application asking',
        e: 'To take an automatic backup whenever a table is modified',
        f: 'To rewrite a slow query into a faster equivalent before execution',
        mmr: 165,
        tags: ["Database & Data Persistence"],
        explanation: 'The trigger fires on the data change itself, so it cannot be bypassed by a client that forgets, ' +
            'which is the guarantee the scenario wants. The near miss says the same without naming the events. The ' +
            'reason to be careful is the same property: logic that runs invisibly does not appear in the application ' +
            'code anyone is reading when they try to explain what happened.'
    },
    {
        setup: 'You must decide where a draft form value lives so it survives a refresh but not a new tab.',
        question: 'What is the difference between cookies, sessionStorage, and localStorage?',
        a: 'Cookies are read asynchronously while the other two are synchronous',
        b: 'sessionStorage is shared between tabs and localStorage is not',
        c: 'Cookies go to the server, sessionStorage is per-tab, localStorage persists',
        d: 'Only one is transmitted, and only one survives closing the tab',
        e: 'sessionStorage offers considerably more capacity than localStorage does',
        f: 'Cookies cannot be read by scripts, which makes them the safe choice',
        mmr: 160,
        tags: ["API Design & Communication"],
        explanation: 'Three stores, three lifetimes: a cookie rides along with requests, sessionStorage is scoped to the ' +
            'one tab and dies with it, localStorage stays until something clears it. The near miss compresses the same ' +
            'three facts. For the scenario, sessionStorage is the fit, because surviving a refresh and not leaking into ' +
            'a second tab is exactly its lifetime.'
    },
    {
        setup: 'Eight UI components each hold references to each other so they can stay in sync.',
        question: 'What is the Mediator pattern?',
        a: 'A pattern for arbitrating between two conflicting sources of truth',
        b: 'A pattern that queues messages until a consumer is ready for them',
        c: 'A pattern routing colleague interactions through one central object',
        d: 'A central object coordinates interactions that would otherwise be direct',
        e: 'A pattern broadcasting an event to every registered subscriber',
        f: 'A pattern that translates between two incompatible component interfaces',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Every component knows the mediator and none knows the others, which turns a web of references ' +
            'into a star and is what makes the eight components in the scenario tractable. The near miss says the same ' +
            'from the mediator\'s side. The risk to watch is that the mediator accumulates all the coordination logic ' +
            'and becomes the object nobody wants to open.'
    },
    {
        setup: 'A colleague argues containers and virtual machines are the same idea at different sizes.',
        question: 'What is the purpose of containerization vs virtualization?',
        a: 'Containers isolate at the hardware level, virtual machines at the process level',
        b: 'A virtual machine reuses the host kernel while a container ships its own',
        c: 'Containers share the host kernel; virtual machines each run a full OS',
        d: 'One virtualises the operating system, the other virtualises hardware',
        e: 'Virtual machines start faster because there is no image to unpack',
        f: 'Containers consume more memory per workload than an equivalent VM',
        mmr: 175,
        tags: ["DevOps & Infrastructure"],
        explanation: 'The shared kernel is the whole difference and everything else follows from it: containers start ' +
            'in milliseconds because there is no boot, and they isolate less strongly because the kernel is common ' +
            'ground. The near miss names the two layers being virtualised. Options a and b state the relationship ' +
            'backwards, which is the most common way this gets misremembered.'
    },
    {
        setup: 'A fetch from your web app to an API on another domain fails in the browser and succeeds from curl.',
        question: 'What is CORS and why is it important?',
        a: 'A server-side firewall rule deciding which addresses may connect',
        b: 'A header that encrypts requests travelling between two different origins',
        c: 'A browser rule naming which origins may read a server response',
        d: 'A mechanism controlling which origins may call an API',
        e: 'A policy governing which sites are permitted to set cookies',
        f: 'A protocol that authenticates requests arriving from another domain',
        mmr: 165,
        tags: ["API Design & Communication"],
        explanation: 'The enforcement is in the browser, which is exactly why curl is unaffected, and what is blocked ' +
            'is your script reading the response rather than the request reaching the server. The near miss says ' +
            'controls which origins may call, which is close and slightly wrong in a way that matters: for a simple ' +
            'request the call still happens. CORS is not a server firewall and is not authentication.'
    },
    {
        setup: 'An editor needs an undo history and the object being edited should not expose its internals.',
        question: 'What is the Memento pattern?',
        a: 'A pattern that frees memory an object no longer needs',
        b: 'A pattern that records each change as an event to be replayed',
        c: 'An externally held snapshot of state for later restoration',
        d: 'A saved snapshot that lets an object be rolled back',
        e: 'A pattern that copies an object deeply whenever it is assigned',
        f: 'A pattern that writes object state to durable storage on a schedule',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The originator produces the snapshot and only it can read one back, so the caretaker holding the ' +
            'history never sees inside. That encapsulation is the point rather than the saving. The near miss names the ' +
            'snapshot without it. Recording each change as a replayable event is event sourcing, which reaches the same ' +
            'goal by keeping the operations instead of the states.'
    },
    {
        setup: 'An orders table holds a customer id and you want the database to reject ids that do not exist.',
        question: 'What is the purpose of database foreign keys?',
        a: 'To mark which column should be encrypted at rest',
        b: 'To join two tables automatically whenever either one is queried',
        c: 'To ensure a referenced row exists before the reference is stored',
        d: 'To enforce referential integrity between two related tables',
        e: 'To build an index on the referencing column for faster joins',
        f: 'To cascade a schema change from a parent table to its children',
        mmr: 155,
        tags: ["Database & Data Persistence"],
        explanation: 'The constraint is checked on write, so an order pointing at a customer that never existed is ' +
            'rejected rather than discovered later by a report. The near miss names the property, referential ' +
            'integrity, which is the same guarantee in its formal term. A foreign key does not create an index for you ' +
            'in every engine, and it does not make joins happen automatically.'
    },
    {
        setup: 'A spec mentions both OAuth and JWT and a teammate treats them as alternatives.',
        question: 'What is the difference between OAuth and JWT?',
        a: 'OAuth is the token format and JWT is the protocol using it',
        b: 'JWT supersedes OAuth, which is no longer recommended for new work',
        c: 'OAuth is a delegated authorization framework; JWT is a token format',
        d: 'One is a protocol for granting access, the other encodes claims',
        e: 'JWT covers authentication while OAuth covers authorization only',
        f: 'OAuth tokens are stateless whereas JWTs require a server lookup',
        mmr: 175,
        tags: ["API Design & Communication"],
        explanation: 'They sit at different layers, so they are not alternatives at all: OAuth describes how one party ' +
            'grants another limited access, and JWT is one way to encode the token that results. An OAuth flow can ' +
            'issue opaque tokens instead, and a JWT can be used with no OAuth anywhere. Option a states the pair the ' +
            'wrong way round, which is the usual slip.'
    },
    {
        setup: 'A feature needs users to write simple filter rules that your code then evaluates.',
        question: 'What is the Interpreter pattern?',
        a: 'A pattern for converting text between two natural languages',
        b: 'A pattern that compiles a grammar into a state machine ahead of time',
        c: 'A pattern making each grammar rule a class that evaluates itself',
        d: 'A way to represent and evaluate a small language in code',
        e: 'An optimisation that rewrites an expression tree before evaluating it',
        f: 'A tool that generates a parser from a grammar specification',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Rules become classes and evaluation is a walk over the resulting tree, which is tidy for a small ' +
            'grammar and grows badly: one class per rule stops being pleasant somewhere around a real language. The ' +
            'near miss describes the goal rather than the structure. A parser generator solves a neighbouring problem, ' +
            'turning grammar text into parsing code.'
    },
    {
        setup: 'A client exceeds its allowed request rate and you must decide what the API does next.',
        question: 'What is the purpose of API throttling?',
        a: 'To add artificial latency so clients cannot infer server load',
        b: 'To reject any request arriving while the server is above capacity',
        c: 'To slow or reject a client that exceeds its allotted request rate',
        d: 'To hold traffic within a quota so one caller cannot starve others',
        e: 'To compress large responses so they consume less outbound bandwidth',
        f: 'To serve popular responses from cache instead of recomputing them',
        mmr: 165,
        tags: ["API Design & Communication", "Performance & Optimization"],
        explanation: 'Throttling is what happens once the limit is hit, and the two responses are to delay or to ' +
            'reject, usually with a status telling the client when to try again. The near miss names the fairness goal ' +
            'the enforcement serves. Rejecting on server load is load shedding, which is a different trigger: capacity ' +
            'rather than an individual quota.'
    },
    {
        setup: 'Your suite is fast and green, and a bug appears where two components meet.',
        question: 'What is the difference between integration tests and unit tests?',
        a: 'Integration tests run faster because they exercise fewer code paths',
        b: 'Unit tests use real dependencies whereas integration tests use doubles',
        c: 'Unit tests exercise one unit alone; integration tests exercise them together',
        d: 'One isolates a component, the other checks components combined',
        e: 'Integration tests are run against the production environment directly',
        f: 'Unit tests need a database because they verify persisted state',
        mmr: 160,
        tags: ["Testing & Quality Assurance"],
        explanation: 'Isolation is the axis, and the scenario is what isolation costs: every unit can be correct while ' +
            'the seam between them is wrong, because no unit test ever exercised the seam. The near miss states the ' +
            'same distinction. Option b has the doubles the wrong way round, which is worth spotting since doubles are ' +
            'the mechanism that produces the isolation.'
    },
    {
        setup: 'A document editor creates one object per character and memory is climbing.',
        question: 'What is the Flyweight pattern?',
        a: 'A pattern that keeps classes small so each has one responsibility',
        b: 'A pattern that defers creating an object until it is first used',
        c: 'A pattern sharing one copy of state across many objects',
        d: 'Intrinsic state is shared so instances cost far less memory',
        e: 'A pattern that evicts the least recently used objects under pressure',
        f: 'A pattern that stores objects compressed and expands them on read',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"],
        explanation: 'State splits in two: the part shared by many instances, such as a glyph and its font, is held ' +
            'once, and the part unique to each, such as its position, is passed in or stored per instance. The near ' +
            'miss uses the formal term for the shared half. The shared state has to be immutable, since one object ' +
            'mutating it would change every user of it at once.'
    },
    {
        setup: 'A query filtering on one column reads the whole table every time it runs.',
        question: 'What is the purpose of database indexes in WHERE clauses?',
        a: 'To decide the order in which the result rows are returned',
        b: 'To let the engine skip rows that the user lacks permission to see',
        c: 'To let the engine locate matching rows without scanning the table',
        d: 'To make filtering cheap by looking rows up rather than reading all',
        e: 'To enforce that the filtered column contains no duplicate values',
        f: 'To split the table so each filter reads a smaller partition',
        mmr: 160,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The index gives the engine a route to the matching rows, so cost tracks the number of matches ' +
            'rather than the size of the table. The near miss states the same effect. Worth knowing when it will not ' +
            'help: wrapping the column in a function, leading wildcards, and filters matching most of the table all ' +
            'send the planner back to a scan.'
    },
    {
        setup: 'A team debates splitting a growing application into separately deployed services.',
        question: 'What is the difference between microservices and monolithic architecture?',
        a: 'Microservices share one deployable artefact split into modules',
        b: 'A monolith cannot be scaled horizontally the way services can',
        c: 'Microservices deploy independently; a monolith ships as one unit',
        d: 'One is many separately released services, the other a single codebase',
        e: 'Monoliths scale better because every call stays inside one process',
        f: 'Microservices are simpler to operate once more than one exists',
        mmr: 170,
        tags: ["Architecture & Design Patterns", "Distributed Systems & Microservices"],
        explanation: 'Independent deployment is the property that matters, since it is what lets teams release without ' +
            'coordinating and what forces every call between them to become a network call. The near miss says the same ' +
            'in terms of codebases, which is not quite it: a monolith can live in many repositories and still ship as ' +
            'one unit. Monoliths do scale horizontally, and more services are harder to operate rather than simpler.'
    },
    {
        setup: 'You have three renderers and four output devices, and subclassing every pair is getting out of hand.',
        question: 'What is the Bridge pattern?',
        a: 'A pattern connecting two networks so traffic can cross between them',
        b: 'A pattern that lets an object stand in for another controlling access',
        c: 'A pattern letting abstraction and implementation vary in separate hierarchies',
        d: 'The interface and its implementation can change without affecting each other',
        e: 'A pattern converting an existing interface into a different expected one',
        f: 'A pattern wrapping an object to add behaviour around its methods',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Two hierarchies joined by composition turn a multiplying problem into an adding one: three plus ' +
            'four classes rather than twelve. That combinatorial relief is when to reach for it. The near miss names ' +
            'the independence without the two hierarchies that deliver it. It is easily confused with Adapter, and the ' +
            'difference is intent: Bridge is designed in, Adapter is retrofitted.'
    },
    {
        setup: 'A new service needs to reach the database and you are filling in its configuration.',
        question: 'What is the purpose of database connection strings?',
        a: 'To define the character encoding the database uses for text columns',
        b: 'To hold the SQL that runs each time a connection opens',
        c: 'To carry the host, credentials and database a client needs to connect',
        d: 'To describe where the database is and how to reach it',
        e: 'To encrypt the credentials so they are safe to keep in source control',
        f: 'To tune the connection so the driver negotiates the fastest protocol',
        mmr: 150,
        tags: ["Database & Data Persistence"],
        explanation: 'One string carries everything the driver needs: address, database, credentials and options. The ' +
            'near miss says where and how without the credentials, and the credentials are the part with consequences. ' +
            'Nothing about the format encrypts anything, which is why a connection string in source control is a ' +
            'leaked password and belongs in the environment or a secret store.'
    },
    {
        setup: 'A product page can tolerate a slightly stale stock count and the checkout cannot.',
        question: 'What is eventual consistency vs strong consistency?',
        a: 'Strong consistency permits stale reads whereas eventual consistency does not',
        b: 'Eventual consistency applies to reads and strong consistency to writes',
        c: 'Strong returns the latest write always; eventual may return a stale value',
        d: 'One guarantees the newest value, the other converges on it later',
        e: 'Eventual consistency is the more reliable choice for financial data',
        f: 'Strong consistency uses less bandwidth because it replicates less often',
        mmr: 180,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'Strong costs coordination and latency on every read or write; eventual is cheap and available and ' +
            'may hand back a value that has been superseded. The near miss states the same pair. The useful move is the ' +
            'one in the scenario: choose per operation rather than per system, since most products contain both kinds ' +
            'of read.'
    },
    {
        setup: 'A file tree contains files and folders, and your code branches on which it is at every step.',
        question: 'What is the Composite pattern?',
        a: 'A pattern combining several small objects into one larger class',
        b: 'A pattern that walks a tree and applies an operation at each node',
        c: 'A pattern giving leaves and containers one shared interface',
        d: 'A part-whole hierarchy the caller can handle without special cases',
        e: 'A pattern that builds a nested structure one level at a time',
        f: 'A pattern that flattens a hierarchy into a single iterable sequence',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'A folder and a file answer the same interface, so asking for a size works on either and the ' +
            'branching in the scenario disappears. The near miss names the outcome, no special cases. The cost is that ' +
            'the shared interface has to include operations that only make sense on containers, so leaves end up with ' +
            'methods that do nothing or refuse.'
    },
    {
        setup: 'A search box builds its SQL by concatenating whatever the user typed.',
        question: 'What is the purpose of database prepared statements?',
        a: 'To open a transaction before the first statement is executed',
        b: 'To validate a query against the schema before it is allowed to run',
        c: 'To send SQL and values separately, keeping input out of the query',
        d: 'To separate the statement from its parameters, blocking injection',
        e: 'To convert query results into the types the application expects',
        f: 'To keep a connection open so the next statement reuses it',
        mmr: 165,
        tags: ["Database & Data Persistence", "API Design & Communication"],
        explanation: 'The query is parsed before the values arrive, so a value can never become part of the statement ' +
            'and injection has nothing to exploit. That is a structural guarantee, not filtering, which is why it beats ' +
            'escaping user input by hand. The near miss names the same mechanism and its benefit. Reuse of the parsed ' +
            'plan is a genuine performance side effect rather than the reason to use them.'
    },
    {
        setup: 'A user pastes a URL that should open one item inside a nested view of your app.',
        question: 'What is the difference between shallow routing and deep linking?',
        a: 'Shallow routing loads a fresh page whereas deep linking updates in place',
        b: 'Deep linking works only within an application, never from outside it',
        c: 'Shallow changes the URL without reloading; deep linking targets specific content',
        d: 'One navigates without a reload, the other addresses a nested view',
        e: 'Deep linking holds more state in memory than shallow routing does',
        f: 'Shallow routing has been superseded by the browser history API',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'They answer different questions and are often used together: shallow routing is about updating ' +
            'the URL without a full reload, deep linking is about a URL addressing something specific inside the app. ' +
            'The near miss states both halves. Option a inverts the first, and the whole point of deep linking is that ' +
            'the link works from outside, which makes option b the confident wrong one.'
    },
    {
        setup: 'A constructor takes eleven arguments, most optional, and call sites are unreadable.',
        question: 'What is the Builder pattern?',
        a: 'A pattern describing how a build pipeline assembles an artefact',
        b: 'A pattern that returns a fully configured object from one constructor call',
        c: 'A builder assembles a complex object step by step',
        d: 'Construction happens in stages rather than in a single call',
        e: 'A pattern deciding at runtime which concrete class to instantiate',
        f: 'A pattern producing new objects by copying an existing instance',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Each step is named, so the eleven arguments become eleven readable calls and the invalid ' +
            'combinations can be rejected before anything is constructed. The near miss says in stages, which is the ' +
            'same idea without the naming that does the work. Factory answers which class to create; Builder answers ' +
            'how to configure one whose class you already know.'
    },
    {
        setup: 'Nightly, records from three operational systems must land in a reporting warehouse.',
        question: 'What is the purpose of ETL processes?',
        a: 'To copy files between two servers on a fixed schedule',
        b: 'To stream events continuously as they are produced by the source',
        c: 'To extract data, reshape it, and load it into a target system',
        d: 'To move data between systems, changing its shape on the way',
        e: 'To take periodic backups of a database into cold storage',
        f: 'To compress warehouse data so historical records cost less to keep',
        mmr: 175,
        tags: ["Database & Data Persistence"],
        explanation: 'Three steps, and the middle one is the reason the acronym exists: source systems disagree about ' +
            'shape, units and identifiers, and the transform reconciles them. The near miss states the same without ' +
            'naming the steps. The modern variant reverses the last two into ELT, loading raw data and transforming ' +
            'inside the warehouse, which is cheaper when storage is cheap.'
    },
    {
        setup: 'A marketing page must appear quickly and be readable by a crawler that runs little JavaScript.',
        question: 'What is the difference between server-side and client-side rendering?',
        a: 'Server-side rendering produces JSON that the browser converts to markup',
        b: 'Client-side rendering requires the server to run the same framework',
        c: 'Server-side sends finished HTML; client-side sends a shell to fill',
        d: 'One builds the markup before sending, the other after',
        e: 'Client-side rendering is safer because no template runs on the server',
        f: 'Server-side rendering transfers less data on every subsequent navigation',
        mmr: 165,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"],
        explanation: 'Where the markup is built decides what arrives first: finished HTML is visible and crawlable ' +
            'immediately, a shell is not until the script has downloaded and run. The near miss states the timing. The ' +
            'trade runs the other way after the first paint, since a client-rendered app navigates by fetching data ' +
            'rather than whole pages.'
    },
    {
        setup: 'Every new record needs the same twenty defaults that one existing record already has.',
        question: 'What is the Prototype pattern?',
        a: 'A pattern for throwaway code written to prove an idea works',
        b: 'A pattern where objects inherit behaviour from a shared parent object',
        c: 'A pattern producing new objects by copying a configured instance',
        d: 'Creation happens by cloning rather than by calling a constructor',
        e: 'A pattern that chooses which subclass to instantiate at runtime',
        f: 'A pattern that assembles an object through a sequence of steps',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Cloning a configured instance is cheaper than reconstructing one, and it means the caller does ' +
            'not need to know the concrete class or the twenty defaults. The near miss names the mechanism without the ' +
            'configured part, which is where the value is. The catch is copy depth: a shallow clone shares nested ' +
            'objects, so the new record can end up editing the original\'s state.'
    },
    {
        setup: 'A colleague asks what a database actually promises when it says a transaction committed.',
        question: 'What is the purpose of database ACID properties?',
        a: 'To define how the engine measures and reports its own throughput',
        b: 'To describe the isolation levels a transaction may choose between',
        c: 'To guarantee a transaction is atomic, consistent, isolated and durable',
        d: 'To make a transaction behave correctly even under failure',
        e: 'To let the planner reorder statements while preserving the result',
        f: 'To compress committed data before it is written to disk',
        mmr: 170,
        tags: ["Database & Data Persistence"],
        explanation: 'Four guarantees: all or nothing, constraints still hold, concurrent transactions do not see each ' +
            'other half-done, and a commit survives a crash. The near miss summarises them as correctness under ' +
            'failure. Isolation is the one that is negotiable in practice: engines offer levels, and most default to ' +
            'something weaker than full serialisability for throughput.'
    },
    {
        setup: 'One version of a routine lists the steps to filter a collection and another states the condition.',
        question: 'What is the difference between imperative and declarative programming?',
        a: 'Imperative code runs on a virtual machine and declarative compiles natively',
        b: 'Declarative code is interpreted whereas imperative code is compiled',
        c: 'Imperative spells out the steps; declarative states the desired result',
        d: 'One describes how to do it, the other what is wanted',
        e: 'Declarative is the better paradigm for essentially every problem',
        f: 'Imperative code uses less memory because nothing is inferred',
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
        d: 'One entry point hides the complexity of what lies behind it',
        e: 'A pattern converting one interface into another a client expects',
        f: 'A pattern wrapping an object to add behaviour around each call',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'One method the three callers can use, with the ordering held in one place instead of copied ' +
            'three times. The near miss says the same as an entry point. A facade simplifies without preventing: the ' +
            'subsystem stays reachable for callers that need more, which is what separates it from a Proxy controlling ' +
            'access and an Adapter translating an interface.'
    },
    {
        setup: 'A dashboard aggregate takes nine seconds to compute and is read hundreds of times an hour.',
        question: 'What is the purpose of database materialized views?',
        a: 'To present a stored query as a virtual table computed on each read',
        b: 'To keep a second copy of a table for reporting workloads',
        c: 'To store a query\'s results physically for later reads to reuse',
        d: 'To persist precomputed results, at the cost of them going stale',
        e: 'To split a wide table into narrower ones that normalise better',
        f: 'To snapshot tables at a point in time for backup purposes',
        mmr: 175,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The results are stored, so the nine seconds is paid on refresh rather than on every read. The near ' +
            'miss adds the cost that comes with that, staleness, which is the thing to decide about: how old an answer ' +
            'the dashboard can accept sets the refresh schedule. Option a describes an ordinary view, which is the ' +
            'thing a materialized view is defined against.'
    },
    {
        setup: 'Tapping a like button leaves the icon unchanged for 400 milliseconds while the request completes.',
        question: 'What is the difference between pessimistic and optimistic UI updates?',
        a: 'Pessimistic updates render sooner because they skip validation',
        b: 'Optimistic updates apply only once the server has confirmed them',
        c: 'Pessimistic waits for the server; optimistic renders first and reverts on failure',
        d: 'One shows the change before confirmation, the other after',
        e: 'Optimistic updates have no rollback path once they are applied',
        f: 'Pessimistic updates cache the response so the next render is instant',
        mmr: 170,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"],
        explanation: 'Optimistic rendering bets the request will succeed and shows the result immediately, which is what ' +
            'removes the 400 milliseconds. The revert path is not optional: without it a failed request leaves the ' +
            'interface asserting something untrue. The near miss states the ordering without that obligation, and ' +
            'option e denies it outright.'
    },
    {
        setup: 'Your app must render an entire widget set for either a light or a dark theme, never a mixture.',
        question: 'What is the Abstract Factory pattern?',
        a: 'A factory declared abstract so subclasses must implement its methods',
        b: 'A factory that returns an interface rather than a concrete type',
        c: 'An interface for creating families of related products without naming classes',
        d: 'One factory produces a whole set of objects meant to go together',
        e: 'A pattern assembling one complex product through successive steps',
        f: 'A pattern producing objects by copying a registered prototype',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The word doing the work is families: one factory produces a matching set, so you cannot ' +
            'accidentally combine a light button with a dark panel. That is the difference from a plain Factory, which ' +
            'makes one kind of thing. The near miss says the same in terms of sets. Option a is the language-level ' +
            'reading of abstract rather than the pattern.'
    },
    {
        setup: 'A report joins six tables and the team proposes copying the customer name onto the orders table.',
        question: 'What is the purpose of database denormalization?',
        a: 'To undo a migration that normalised the schema incorrectly',
        b: 'To remove constraints so that writes complete more quickly',
        c: 'To duplicate data deliberately so reads need fewer joins',
        d: 'To trade storage and write cost for faster queries',
        e: 'To compress tables by removing columns nothing reads any more',
        f: 'To move integrity checks from the database into the application',
        mmr: 170,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'Deliberately is the word that separates this from a badly designed schema: the duplication is ' +
            'chosen, with the update problem accepted in exchange for the join saved. The near miss names the trade. ' +
            'The obligation it creates is real, since a customer changing their name now means updating every copy, ' +
            'and forgetting one is how reports start disagreeing.'
    },
    {
        setup: 'You must run untrusted customer code and are choosing the isolation boundary.',
        question: 'What is the difference between containers and VMs in terms of isolation?',
        a: 'Containers isolate more strongly because each has its own kernel',
        b: 'Virtual machines rely on namespaces where containers rely on a hypervisor',
        c: 'Virtual machines isolate at the hypervisor with their own kernel',
        d: 'One boundary is the kernel itself, the other is inside it',
        e: 'Containers are the more secure option for running untrusted code',
        f: 'Virtual machines pack workloads more densely onto the same host',
        mmr: 175,
        tags: ["DevOps & Infrastructure"],
        explanation: 'A container is separated by kernel features while sharing that kernel, so a kernel vulnerability ' +
            'is a path between containers; a virtual machine has its own kernel behind a hypervisor, which is a much ' +
            'smaller surface. For untrusted code that difference decides it. The near miss states where each boundary ' +
            'sits. Options a, b and e all invert the relationship.'
    },
    {
        setup: 'Callers need to walk a collection whose storage might change from an array to a tree.',
        question: 'What is the Iterator pattern?',
        a: 'A language construct that repeats a block until a condition fails',
        b: 'A pattern that applies an operation to every element of a structure',
        c: 'A pattern giving sequential access without exposing the representation',
        d: 'A way to traverse a collection without knowing how it stores things',
        e: 'A pattern that loads elements lazily as the consumer requests them',
        f: 'A pattern presenting several collections as though they were one',
        mmr: 165,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Without exposing the representation is the clause that matters: callers get one element after ' +
            'another and never learn whether they came from an array or a tree, so the storage can change underneath ' +
            'them. The near miss says the same more plainly. Laziness is something iterators often enable rather than ' +
            'part of the definition.'
    },
    {
        setup: 'The database is unreachable and requests are piling up waiting for connections.',
        question: 'What is the purpose of database connection timeouts?',
        a: 'To cap how long a single query is permitted to run',
        b: 'To close a connection once it has served a set number of statements',
        c: 'To stop a caller waiting indefinitely when a connection cannot be had',
        d: 'To fail fast rather than block when the database is unreachable',
        e: 'To recycle connections so the pool never hands out a stale one',
        f: 'To cap how many clients may hold a connection at once',
        mmr: 160,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'Without a bound, an unreachable database converts into threads blocked forever and an outage ' +
            'that spreads to everything sharing the pool. The near miss names the intent. Note the distinction from a ' +
            'statement timeout, which bounds a query that is running: this one bounds the wait to get a connection at ' +
            'all, and a healthy service usually wants both.'
    },
    {
        setup: 'An order spans three services and must not leave stock reserved when payment fails.',
        question: 'What is the difference between saga pattern and two-phase commit?',
        a: 'A saga holds locks for longer, whereas 2PC releases them immediately',
        b: 'Two-phase commit works across services while sagas work in one process',
        c: 'A saga compensates to undo; 2PC holds locks until all agree',
        d: 'One rolls forward with compensation, the other blocks until everyone commits',
        e: 'Two-phase commit scales better because no coordinator is involved',
        f: 'Sagas can only be run synchronously, step by step, in order',
        mmr: 185,
        tags: ["Distributed Systems & Microservices", "Architecture & Design Patterns"],
        explanation: 'A saga commits each step for real and undoes earlier ones with compensating actions when a later ' +
            'step fails, so nothing is held and other users see intermediate states. Two-phase commit keeps everyone ' +
            'locked until all participants agree, which gives atomicity and blocks if the coordinator dies. The near ' +
            'miss names both strategies. Options a and e state the properties backwards.'
    },
    {
        setup: 'Your business rules import the Postgres client directly and you are asked to invert that.',
        question: 'What is dependency inversion principle?',
        a: 'Dependencies should be resolved in reverse order of declaration',
        b: 'A container should construct and wire every object the app uses',
        c: 'High-level and low-level modules should both depend on abstractions',
        d: 'Policy should not depend on the details that implement it',
        e: 'Every dependency should be passed in rather than constructed inside',
        f: 'Concrete classes should be preferred over interfaces wherever possible',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Both sides depend on an interface, and the important detail is who owns it: the business rules ' +
            'declare the interface they need, and the database code implements it, which is what reverses the arrow. ' +
            'The near miss states it as policy and details. Dependency injection, option e, is a technique often used ' +
            'to satisfy this and is not the same principle.'
    },
    {
        setup: 'An orchestrator needs to know when to route traffic to a new instance and when to restart it.',
        question: 'What is the purpose of health checks in microservices?',
        a: 'To report code quality metrics from each service to a dashboard',
        b: 'To confirm a service has enough capacity for the traffic it expects',
        c: 'To let the platform tell whether a service is alive and ready',
        d: 'To signal when an instance should stop receiving traffic',
        e: 'To restart any service whose response times exceed a threshold',
        f: 'To decide which instance the load balancer should favour next',
        mmr: 170,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"],
        explanation: 'Alive and ready are two different questions and the scenario needs both: liveness failing means ' +
            'restart me, readiness failing means keep traffic away for now. Conflating them is the common mistake, ' +
            'because a service that is briefly busy gets killed instead of drained. The near miss covers the readiness ' +
            'half only.'
    },
    {
        setup: 'A deployment is under CPU pressure and you must choose between more pods and bigger ones.',
        question: 'What is the difference between horizontal pod autoscaling and vertical scaling?',
        a: 'Horizontal autoscaling changes CPU limits while vertical adds replicas',
        b: 'Vertical scaling happens automatically whereas horizontal needs configuring',
        c: 'HPA changes how many pods run; vertical what each gets',
        d: 'One adds replicas, the other enlarges the pods you already have',
        e: 'Vertical scaling responds faster because no scheduling is required',
        f: 'Horizontal autoscaling works by editing the pod spec in place',
        mmr: 175,
        tags: ["DevOps & Infrastructure"],
        explanation: 'Count versus size. The practical difference is disruption: adding pods leaves the running ones ' +
            'alone, while changing a pod\'s resources generally means replacing it, which is why the two are awkward to ' +
            'run together on the same workload. The near miss states the same pair. Option a inverts them.'
    },
    {
        setup: 'Every caller of a lookup has to check for null before using the result.',
        question: 'What is the null object pattern?',
        a: 'A pattern that centralises all the null checks into one helper',
        b: 'A wrapper type that makes the absence of a value explicit',
        c: 'A stand-in object with neutral behaviour, used instead of returning null',
        d: 'Callers get a harmless object rather than something they must check',
        e: 'A guard clause that returns early whenever an argument is null',
        f: 'A shared instance representing the empty case for the whole process',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The absent case is represented by a real object that does nothing harmful, so callers stop ' +
            'branching and the neutral behaviour lives in one place. The near miss states the caller\'s experience. ' +
            'Option b describes an option or maybe type, which solves the same problem by the opposite move: making ' +
            'absence explicit rather than invisible.'
    },
    {
        setup: 'A report query works and takes eleven seconds, and the plan shows a sequential scan.',
        question: 'What is the purpose of database query optimization?',
        a: 'To reformat SQL so that it reads more clearly to the next developer',
        b: 'To rewrite queries into the dialect the target database prefers',
        c: 'To reduce the time and resources a query needs to return its result',
        d: 'To make the engine reach the same answer by a cheaper path',
        e: 'To compress the result set before it travels back to the client',
        f: 'To encrypt query text so it cannot be read from the query log',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The answer must not change; only the cost of reaching it. That constraint is what makes the ' +
            'execution plan the tool rather than intuition, since the plan says which step is expensive and why. The ' +
            'near miss states the same rule. Reformatting SQL is a readability change and has no effect on the plan.'
    },
    {
        setup: 'An endpoint kicks off a report that takes two minutes and the client is holding the connection open.',
        question: 'What is the difference between synchronous and asynchronous APIs?',
        a: 'Synchronous calls return faster because there is no queue involved',
        b: 'Asynchronous APIs guarantee delivery whereas synchronous ones do not',
        c: 'Synchronous calls block until the response; asynchronous ones do not',
        d: 'One makes the caller wait, the other lets it carry on',
        e: 'Asynchronous APIs hold no state between one request and the next',
        f: 'Synchronous APIs are the ones implemented using callback functions',
        mmr: 160,
        tags: ["API Design & Communication", "Concurrency & Async Programming"],
        explanation: 'Whether the caller waits is the difference. For the scenario the asynchronous shape is the fit: ' +
            'accept the request, return an identifier immediately, and let the client poll or be called back, so no ' +
            'connection is held for two minutes. The near miss says the same. The cost is that the client now has to ' +
            'track work it cannot see finish.'
    },
    {
        setup: 'Creating a database connection or a worker thread costs milliseconds and happens thousands of times.',
        question: 'What is the object pool pattern?',
        a: 'A pattern that shares one instance across the whole application',
        b: 'A pattern that defers creating an object until it is first needed',
        c: 'A pattern keeping expensive objects and handing them out again',
        d: 'A cache of ready instances borrowed and returned by callers',
        e: 'A technique that allocates a large block of memory in one go',
        f: 'A strategy telling the collector which objects it may not reclaim',
        mmr: 170,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"],
        explanation: 'The cost of construction is paid once per object rather than once per use, which is why ' +
            'connection pools exist. The near miss describes the borrow-and-return mechanism. The obligation it creates ' +
            'is resetting state: an object handed back dirty leaks one caller\'s data into the next, which is the bug ' +
            'pools are most known for.'
    },
    {
        setup: 'Twelve services each implement their own authentication and rate limiting, slightly differently.',
        question: 'What is the purpose of API gateways?',
        a: 'To generate client libraries from the published API specification',
        b: 'To keep a registry of which services are currently reachable',
        c: 'One entry point handling auth, routing and rate limiting for many services',
        d: 'To pull cross-cutting concerns out of each individual service',
        e: 'To cache every response so that backends are rarely called at all',
        f: 'To translate between the protocols that different services speak',
        mmr: 175,
        tags: ["Distributed Systems & Microservices", "API Design & Communication"],
        explanation: 'Concerns every service needs and none should own move to the edge, so they are implemented once ' +
            'and consistently. The near miss names that motivation. The risk to watch is the gateway becoming a place ' +
            'where business logic accumulates, at which point it is a single point of failure that every team has to ' +
            'coordinate through.'
    },
    {
        setup: 'Two subscribers attach to the same stream and one of them receives nothing that arrived earlier.',
        question: 'What is the difference between hot and cold observables?',
        a: 'Hot observables emit synchronously while cold ones emit asynchronously',
        b: 'Cold observables push values whereas hot ones must be pulled',
        c: 'Hot observables share one execution; cold ones run per subscriber',
        d: 'Subscribing late to one loses values already emitted, to the other not',
        e: 'Cold observables can only ever produce values synchronously',
        f: 'Hot observables retain every past value, which is why they cost memory',
        mmr: 180,
        tags: ["Concurrency & Async Programming"],
        explanation: 'A cold observable starts its work for each subscriber, so every subscriber sees the sequence from ' +
            'the beginning; a hot one is already running and shares it, so a late subscriber misses whatever happened ' +
            'before it arrived, which is the scenario. The near miss describes that consequence. This is the usual ' +
            'cause of an HTTP call firing twice because two components subscribed.'
    },
    {
        setup: 'Eligibility rules keep multiplying and each report combines them slightly differently.',
        question: 'What is the specification pattern?',
        a: 'A pattern for keeping written requirements alongside the code',
        b: 'A pattern that validates input at the boundary of the application',
        c: 'A business rule becomes an object, combinable with others',
        d: 'Predicates as objects, so rules compose with and, or and not',
        e: 'A fluent interface for assembling database queries programmatically',
        f: 'A pattern that generates test cases from a written specification',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Each rule is an object that can answer whether something satisfies it, and because they are ' +
            'objects they combine, so a new report is a combination rather than new code. The near miss names the ' +
            'mechanism, predicates that compose. The usual complication is translating a composed specification into a ' +
            'query rather than filtering in memory.'
    },
    {
        setup: 'The server loses power mid-transaction and restarts with the data files partly updated.',
        question: 'What is the purpose of database write-ahead logging?',
        a: 'To keep an audit record of who changed which rows and when',
        b: 'To replicate committed changes out to the standby servers',
        c: 'To write changes to the log before the data pages, enabling recovery',
        d: 'The log is durable first, which is what makes recovery possible',
        e: 'To batch small writes so the disk sees fewer, larger operations',
        f: 'To compress transaction data before it is committed to storage',
        mmr: 180,
        tags: ["Database & Data Persistence"],
        explanation: 'Before is the entire idea: the intention is durable ahead of the change, so recovery can replay ' +
            'what was committed and roll back what was not. That is how the D in ACID is actually delivered. The near ' +
            'miss states the ordering as the cause. Replication commonly ships the same log, which is a use of it ' +
            'rather than its purpose.'
    },
    {
        setup: 'One API names things and uses HTTP verbs on them; another exposes endpoints named for actions.',
        question: 'What is the difference between REST and RPC?',
        a: 'REST runs over HTTP whereas RPC requires its own binary transport',
        b: 'RPC keeps no state between calls while REST maintains a session',
        c: 'REST models resources acted on by verbs; RPC exposes the actions themselves',
        d: 'One names things and uses HTTP methods, the other names operations',
        e: 'RPC is faster in every case because its payloads are always smaller',
        f: 'REST has no way to express an update, only a read of a resource',
        mmr: 170,
        tags: ["API Design & Communication"],
        explanation: 'Nouns against verbs. REST gets uniform semantics and cacheability from the small fixed method ' +
            'set, and pays when an operation does not fit the shape of acting on a resource. RPC says exactly what it ' +
            'does and gives up those uniform properties. The near miss states the same contrast. RPC over HTTP is ' +
            'common, so option a is wrong on a point people often assume.'
    },
    {
        setup: 'A rarely used component costs half a second to construct and is created on every page load.',
        question: 'What is the lazy initialization pattern?',
        a: 'A code smell where work is deferred until it becomes urgent',
        b: 'A pattern that constructs every dependency eagerly at startup',
        c: 'An object is not created until the first time something asks for it',
        d: 'Construction is deferred to the point of first use',
        e: 'A cache that keeps the result of the first call for later reuse',
        f: 'A technique that releases objects early to prevent memory leaks',
        mmr: 165,
        tags: ["Architecture & Design Patterns", "Performance & Optimization"],
        explanation: 'Nothing is built until it is needed, so the pages that never touch the component pay nothing. ' +
            'The near miss states the same deferral. Two costs come with it: the first caller absorbs the half second, ' +
            'and under concurrency two callers can both find it missing and construct it, which is why lazy ' +
            'initialisation and locking usually appear together.'
    },
    {
        setup: 'Reporting queries are slowing down the same database that serves customer writes.',
        question: 'What is the purpose of database read replicas?',
        a: 'To hold an archived copy of data that the primary has deleted',
        b: 'To split the rows across servers so each holds a distinct subset',
        c: 'To serve read traffic elsewhere, taking load off the primary',
        d: 'Reads scale out, though a replica may lag behind the primary',
        e: 'To encrypt data at rest without slowing the primary database',
        f: 'To compress historical tables so the primary stays small',
        mmr: 170,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"],
        explanation: 'Every replica holds the whole dataset, so reads distribute and writes still go to one place, ' +
            'which is why replicas help this scenario and do nothing for write capacity. The near miss adds the ' +
            'consequence that decides where they can be used: replication lag means a read straight after a write may ' +
            'not see it. Sharding, option b, is the answer to write volume.'
    },
    {
        setup: 'A helper sorts the list you passed it, and the caller finds its own list reordered.',
        question: 'What is the difference between mutable and immutable data structures?',
        a: 'Immutable structures are copied on read while mutable ones are not',
        b: 'Mutable structures are safe to share between threads without locking',
        c: 'Mutable values change in place; immutable ones cannot',
        d: 'Changing an immutable structure means producing a new one',
        e: 'Immutable structures always consume more memory than mutable ones',
        f: 'Mutable structures cannot be used as keys in a hash-based collection',
        mmr: 160,
        tags: ["Architecture & Design Patterns"],
        explanation: 'In place is the phrase that matters, and the scenario is the cost of it: sharing a mutable ' +
            'structure means every holder can be surprised by every other. The near miss states the consequence for ' +
            'immutable values. Immutability is what makes sharing across threads safe without locks, so option b has ' +
            'the safety exactly backwards.'
    },
    {
        setup: 'Prices are stored as floating-point numbers and totals are off by a cent.',
        question: 'What is the money pattern?',
        a: 'A pattern describing how payment providers should be integrated',
        b: 'A pattern that stores amounts as floating-point values with rounding',
        c: 'A value object pairing amount with currency and its arithmetic',
        d: 'Money is modelled as a type, not as a bare number',
        e: 'A wrapper ensuring decimal precision is preserved in calculations',
        f: 'A service that converts between currencies at the current rate',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Carrying the currency with the amount is half the value and the arithmetic is the other half: ' +
            'the type can refuse to add dollars to euros, and can round and allocate in one audited place. The near ' +
            'miss says model it as a type. Precision, option e, is a real requirement the pattern usually satisfies ' +
            'with integer minor units, and it is not the whole idea.'
    },
    {
        setup: 'The same expensive lookup query runs unchanged hundreds of times a minute.',
        question: 'What is the purpose of database query caching?',
        a: 'To keep a record of every query the database has executed',
        b: 'To hold the compiled plan so the query need not be reparsed',
        c: 'To return a stored result when the same query is asked again',
        d: 'Repeated identical queries are answered without touching the tables',
        e: 'To reorganise tables so that the common queries touch fewer rows',
        f: 'To encrypt result sets before they are sent back to the client',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The stored result skips the work entirely, which is a bigger saving than skipping the parse. ' +
            'The near miss states the same effect. Option b describes plan caching, a different and complementary ' +
            'mechanism. The hard part is invalidation: a cached result must be discarded when the underlying rows ' +
            'change, which is why several engines abandoned built-in query caches.'
    },
    {
        setup: 'Two transactions read the same row, both modify it, and one update disappears.',
        question: 'What is the difference between optimistic and pessimistic concurrency control?',
        a: 'Optimistic control uses row versions while pessimistic uses timestamps',
        b: 'Pessimistic control detects the conflict once the transaction has committed',
        c: 'Optimistic lets writes proceed and fails at commit; pessimistic blocks first',
        d: 'One assumes contention is rare, the other assumes it is common',
        e: 'Pessimistic control keeps no state, so nothing has to be released',
        f: 'Optimistic control removes the possibility of a lost update entirely',
        mmr: 180,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'Both prevent the lost update in the scenario and they do it at opposite ends: optimistic detects ' +
            'the clash at commit and asks the loser to retry, pessimistic prevents it by locking and makes the second ' +
            'transaction wait. The near miss names the assumption each is tuned for. Option f overstates optimistic ' +
            'control: it detects the conflict rather than eliminating it, which is why a retry path is mandatory.'
    },
    {
        setup: 'A guest customer has no account, and every method now begins by checking for that.',
        question: 'What is the special case pattern?',
        a: 'A handler that catches the exceptions an unusual input might raise',
        b: 'A branch at the top of a method dealing with the awkward inputs',
        c: 'A subclass encoding the unusual case, sparing callers a conditional',
        d: 'Polymorphism carries the special behaviour instead of an if statement',
        e: 'A registry mapping each known edge case onto its own handler',
        f: 'A flag on the object marking it as requiring different treatment',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'A GuestCustomer type answers the same interface with the guest behaviour built in, so the checks ' +
            'disappear from every caller into one class. The near miss names the mechanism, polymorphism instead of a ' +
            'conditional. This is the same family as the null object pattern, which is the special case where the ' +
            'special thing is absence.'
    },
    {
        setup: 'An events table holds five years of rows and almost every query asks about last month.',
        question: 'What is the purpose of database partitioning?',
        a: 'To move each table onto a database server of its own',
        b: 'To keep a full copy of every table on several machines',
        c: 'To split one table into pieces each query can scan selectively',
        d: 'A large table is divided, usually by date or by key range',
        e: 'To take a backup of each section of the data independently',
        f: 'To encrypt the columns holding the most sensitive information',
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
        d: 'One finds the candidates, the other picks which one gets the call',
        e: 'Load balancing can only ever be done on the client side',
        f: 'Discovery caches the responses so repeat lookups are avoided',
        mmr: 175,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'Two steps in sequence, and they are usually implemented together, which is why they get ' +
            'conflated: discovery produces the list, balancing selects from it. The near miss states the same order. ' +
            'Option a swaps them, which is the mistake worth catching, since a system can have discovery with no ' +
            'balancing at all.'
    },
    {
        setup: 'An auditor asks not just what an account balance is now, but how it reached that figure.',
        question: 'What is the event sourcing pattern?',
        a: 'A pattern for emitting application events to a monitoring system',
        b: 'A pattern where services communicate only by publishing events',
        c: 'The stored sequence of changes yields the current state',
        d: 'Events are the record of truth rather than the current row',
        e: 'A separate audit table recording every change made to the data',
        f: 'A durable queue holding events until each consumer has read them',
        mmr: 185,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"],
        explanation: 'Nothing is overwritten: the events are the truth and current state is a fold over them, so the ' +
            'auditor\'s question is answerable by construction and you can rebuild state as of any past moment. The ' +
            'near miss names that inversion. An audit table, option e, records history alongside a mutable current row, ' +
            'which is the conventional approach and can disagree with itself.'
    },
    {
        setup: 'A table that is heavily updated keeps growing on disk even though the row count is flat.',
        question: 'What is the purpose of database vacuum operations?',
        a: 'To delete rows that have passed their configured retention period',
        b: 'To rebuild every index so lookups stop degrading over time',
        c: 'To reclaim space from dead rows and refresh the planner statistics',
        d: 'To recover storage that updates and deletes left behind',
        e: 'To take a consistent backup while the database keeps serving',
        f: 'To compress old table pages so they occupy less disk',
        mmr: 170,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'In a multi-version engine an update writes a new row version and leaves the old one behind, which ' +
            'is exactly the growth in the scenario. Vacuum reclaims those and refreshes the statistics the planner ' +
            'relies on, and the second half matters as much: stale statistics produce bad plans. The near miss covers ' +
            'the space and not the statistics.'
    },
    {
        setup: 'Your integration checks a partner API every thirty seconds and almost always finds nothing new.',
        question: 'What is the difference between polling and webhooks?',
        a: 'Polling delivers the update the instant it happens on the server',
        b: 'Webhooks require the client to hold a connection open continuously',
        c: 'Polling asks repeatedly; a webhook arrives on the event itself',
        d: 'One pulls on a schedule, the other is notified as things happen',
        e: 'Webhooks consume more bandwidth because each carries a full payload',
        f: 'Polling is the more reliable option since nothing can be missed',
        mmr: 165,
        tags: ["API Design & Communication"],
        explanation: 'Pull against push. Polling wastes most of its requests and is simple, needs nothing publicly ' +
            'reachable, and cannot silently stop. Webhooks are efficient and timely and require an endpoint that is ' +
            'reachable, verified and tolerant of retries. The near miss states the same contrast. Option f overstates ' +
            'polling\'s reliability, since anything changing twice between polls is still missed.'
    },
    {
        setup: 'A legacy system must be replaced and cannot be taken offline for the rewrite.',
        question: 'What is the strangler fig pattern?',
        a: 'A deployment approach where the old version is kept warm alongside',
        b: 'A rewrite carried out on a branch and merged once it is complete',
        c: 'New code takes over piece by piece until the legacy system can go',
        d: 'A migration done incrementally rather than as one cutover',
        e: 'Two identical environments with traffic switched between them',
        f: 'A plan for reverting quickly if a migration turns out badly',
        mmr: 180,
        tags: ["Architecture & Design Patterns", "DevOps & Infrastructure"],
        explanation: 'A facade in front routes each capability to whichever system owns it now, and capabilities move ' +
            'across one at a time until nothing routes to the old system. Every step is releasable and reversible, ' +
            'which the branch rewrite in option b is not. The near miss states the incremental property. Option e is ' +
            'blue-green, which switches versions of the same system rather than migrating between two.'
    },
    {
        setup: 'A bulk import must not interleave with other writes to the same table.',
        question: 'What is the purpose of database table locking?',
        a: 'To restrict which users are permitted to read a given table',
        b: 'To keep a table in memory so that queries against it stay fast',
        c: 'To serialise access so concurrent writes cannot corrupt the data',
        d: 'To stop two transactions modifying the same rows at once',
        e: 'To hold a table steady while a backup of it is taken',
        f: 'To let the planner assume the table will not change mid-query',
        mmr: 165,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'Ordering the access is what protects the data, and a table lock is the blunt version: correct, ' +
            'and it stops everyone rather than only the conflicting writer. The near miss describes row-level locking, ' +
            'which is the finer-grained tool and the usual default. Permissions, option a, are access control and a ' +
            'different mechanism entirely.'
    },
    {
        setup: 'You have two datacentres and must decide whether the second one serves traffic.',
        question: 'What is the difference between active-active and active-passive failover?',
        a: 'Active-active keeps one node idle while active-passive uses them all',
        b: 'Active-passive needs synchronous replication and active-active does not',
        c: 'Active-active serves from every node; active-passive holds one in reserve',
        d: 'One runs them all live, the other keeps a standby waiting',
        e: 'Active-passive is the more reliable because nothing is shared',
        f: 'Active-active needs less hardware since the load is spread out',
        mmr: 175,
        tags: ["Distributed Systems & Microservices", "DevOps & Infrastructure"],
        explanation: 'Active-active uses the capacity you are paying for and proves continuously that the second site ' +
            'works, at the cost of handling writes in two places. Active-passive is simpler and carries the risk that ' +
            'the standby is never exercised until the day it matters. The near miss states the same split. Option a ' +
            'inverts it and option f has the hardware argument backwards.'
    },
    {
        setup: 'Your write model is a normalised set of tables and the read side needs a wide denormalised view.',
        question: 'What is the CQRS pattern?',
        a: 'A rule that a method must not both return data and change state',
        b: 'A pattern requiring reads and writes to hit separate databases',
        c: 'A design giving reads and writes separately optimised models',
        d: 'The query side and the command side get separate models',
        e: 'A repository split into one interface for reads and one for writes',
        f: 'A prerequisite that must be in place before event sourcing can work',
        mmr: 185,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Two models rather than two databases: separate stores are one way to do it and are not required, ' +
            'which makes option b the tempting overstatement. The near miss states the separation in the pattern\'s own ' +
            'vocabulary. Option a is command query separation, the method-level rule this is named after. CQRS and ' +
            'event sourcing pair well and neither requires the other.'
    },
    {
        setup: 'A report reads rows that another transaction later rolls back.',
        question: 'What is the purpose of database isolation levels?',
        a: 'To determine which schemas a given connection is allowed to reach',
        b: 'To set how long a transaction may run before it is aborted',
        c: 'To control what one transaction can see of another\'s uncommitted work',
        d: 'To trade consistency against concurrency, one level at a time',
        e: 'To encrypt each transaction so other sessions cannot observe it',
        f: 'To decide which partition of a table a transaction may touch',
        mmr: 180,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'Each level permits a named set of anomalies: dirty reads, which is the scenario, then ' +
            'non-repeatable reads, then phantoms. The near miss names the trade the levels exist to let you make, since ' +
            'stricter isolation costs concurrency. Most engines default to something short of full serialisability, so ' +
            'the anomalies your code must tolerate are a choice somebody already made.'
    },
    {
        setup: 'One proxy sits on the corporate network for outbound traffic, another in front of your servers.',
        question: 'What is the difference between forward proxy and reverse proxy?',
        a: 'A forward proxy terminates TLS while a reverse proxy passes it through',
        b: 'Reverse proxies sit on the client machine and forward proxies at the edge',
        c: 'A forward proxy acts for the client; a reverse proxy acts for the server',
        d: 'One hides who is asking, the other hides who is answering',
        e: 'Reverse proxies exist purely to cache responses close to users',
        f: 'Only a forward proxy is able to distribute load across backends',
        mmr: 170,
        tags: ["DevOps & Infrastructure", "Distributed Systems & Microservices"],
        explanation: 'Who the proxy represents is the whole distinction, and the near miss puts it memorably: one hides ' +
            'the client from the server, the other hides the servers from the client. Everything else follows. Load ' +
            'balancing is a reverse-proxy job, so option f is exactly backwards, and both kinds can terminate TLS.'
    },
    {
        setup: 'Classes call a global registry to fetch whatever collaborator they need.',
        question: 'What is the service locator pattern?',
        a: 'A component that discovers the network addresses of running services',
        b: 'A pattern where each class constructs the collaborators it needs',
        c: 'A central registry classes ask for the dependency they want',
        d: 'A lookup that hands back a collaborator on request',
        e: 'A container that injects dependencies through the constructor',
        f: 'A factory that decides which concrete implementation to build',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The class pulls its dependencies instead of being handed them, which is the difference from ' +
            'dependency injection and the reason it is often called an anti-pattern: the dependencies no longer appear ' +
            'in the constructor, so you cannot tell what a class needs without reading its body. The near miss ' +
            'describes the lookup. Option a is service discovery, a network concern with a similar name.'
    },
    {
        setup: 'Under load your service exhausts the database connection limit and other applications are refused.',
        question: 'What is the purpose of database connection pooling parameters?',
        a: 'To record how many connections each application has opened',
        b: 'To decide which replica a pooled connection should be opened against',
        c: 'To bound pool size and decide when idle connections are discarded',
        d: 'To set the minimum and maximum connections the pool will hold',
        e: 'To configure the encryption used on connections in the pool',
        f: 'To spread queries evenly across the connections currently open',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The maximum is the one that matters here, because it is what stops one service consuming the ' +
            'database\'s whole connection budget. Idle timeouts and lifetimes matter for a different reason: a ' +
            'connection held too long can be silently dropped by a firewall and fail on next use. The near miss names ' +
            'the sizing and omits the recycling.'
    },
    {
        setup: 'A CPU-heavy job must run in parallel and the language has a global interpreter lock.',
        question: 'What is the difference between thread pool and process pool?',
        a: 'A thread pool can run on several cores while a process pool cannot',
        b: 'Process pools share memory whereas thread pools copy it per worker',
        c: 'Threads share the process memory; separate processes each have their own',
        d: 'One shares address space, the other pays to isolate it',
        e: 'A process pool is the safer choice in every situation',
        f: 'Thread pools consume more CPU because of the context switching',
        mmr: 175,
        tags: ["Concurrency & Async Programming"],
        explanation: 'Shared memory makes threads cheap to start and cheap to communicate between, and it is what ' +
            'requires locking. Separate address spaces make processes expensive and independent, which is what sidesteps ' +
            'an interpreter lock for CPU-bound work. The near miss states the same trade. Options a and b invert the ' +
            'relationship.'
    },
    {
        setup: 'One request touches four repositories and each saves immediately, so a later failure leaves half-written data.',
        question: 'What is the unit of work pattern?',
        a: 'A pattern that measures how much work a component performs',
        b: 'A pattern that opens a transaction around every repository call',
        c: 'A tracker holding changes in memory and committing them together',
        d: 'One object records what changed and writes it in a single commit',
        e: 'A repository method that saves an entity and its children at once',
        f: 'A manager holding one database session open per user request',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"],
        explanation: 'Nothing is written until the end, so the four repositories contribute to one commit and the ' +
            'half-written state in the scenario cannot occur. The near miss states the same in terms of the tracking ' +
            'object. Option b is the failure being described rather than the fix: a transaction per call is exactly ' +
            'what leaves partial data behind.'
    },
    {
        setup: 'A query is slow and you want to know what the engine intends to do before you change anything.',
        question: 'What is the purpose of database explain plans?',
        a: 'To render a query in a form that is easier for people to read',
        b: 'To report how long a query took the last time it was executed',
        c: 'To show the path the planner chose, and what it expects that to cost',
        d: 'To reveal whether the engine will scan or use an index',
        e: 'To lay the result set out in a more readable column format',
        f: 'To check the query parses before it is sent for execution',
        mmr: 170,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The plan is the engine telling you its strategy and its estimates, which turns tuning from ' +
            'guesswork into reading. The near miss names the single most common thing you look for. The detail worth ' +
            'carrying: those are estimates, and when they diverge wildly from reality the cause is usually stale ' +
            'statistics, which is why the analyze variant that reports actual rows is the more useful one.'
    },
    {
        setup: 'A user posts a comment then a reply to it, and another user sees the reply before the comment.',
        question: 'What is the difference between eventual consistency and causal consistency?',
        a: 'Eventual consistency is the stronger of the two guarantees',
        b: 'Causal consistency guarantees every replica agrees immediately',
        c: 'Causal preserves the order of related operations; eventual guarantees neither',
        d: 'One keeps cause before effect, the other only converges',
        e: 'Eventual consistency is faster because fewer replicas are contacted',
        f: 'Causal consistency depends on the machines having synchronised clocks',
        mmr: 185,
        tags: ["Distributed Systems & Microservices"],
        explanation: 'Causal consistency rules out exactly the anomaly in the scenario: operations that depend on each ' +
            'other are seen in order, while unrelated ones may be seen in any order. That makes it stronger than ' +
            'eventual and weaker than strong. The near miss states the same. It is tracked with logical clocks and ' +
            'version vectors rather than synchronised time, so option f names the fragile approach it avoids.'
    },
    {
        setup: 'A collision routine must behave differently for every pairing of two shape types.',
        question: 'What is the double dispatch pattern?',
        a: 'A messaging approach where each message is deliberately sent twice',
        b: 'A pattern where a method is overloaded on two parameter types',
        c: 'A pattern where the runtime types of two objects choose the method',
        d: 'Dispatch happens twice, so both participants influence the result',
        e: 'A pattern where a handler delegates to a second handler in turn',
        f: 'A command that carries both its request and its compensating action',
        mmr: 180,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Ordinary method calls dispatch on one runtime type, the receiver, and overload resolution uses ' +
            'the static type of the argument, which is why option b is not the same thing. Two chained calls let both ' +
            'runtime types participate. The near miss names that mechanism. This is how the Visitor pattern works ' +
            'underneath.'
    },
    {
        setup: 'A bad deployment corrupted data at 14:05 and the last full backup is from midnight.',
        question: 'What is the purpose of database WAL archiving?',
        a: 'To delete old log segments once the disk begins to fill up',
        b: 'To keep the log in memory so recovery does not need the disk',
        c: 'To retain log segments for restoring to any chosen moment',
        d: 'Preserving the logs is what makes point-in-time recovery possible',
        e: 'To compress the database files so backups transfer more quickly',
        f: 'To encrypt the log so its contents cannot be read from backup',
        mmr: 180,
        tags: ["Database & Data Persistence", "DevOps & Infrastructure"],
        explanation: 'Restore the midnight backup, replay the archived log up to 14:04, and stop. Without the archive ' +
            'your only options are midnight or nothing. The near miss names the capability, point-in-time recovery. ' +
            'Option a describes the default behaviour that archiving exists to prevent, since a database recycles log ' +
            'segments once they are no longer needed for crash recovery.'
    },
    {
        setup: 'Your database pods come back with new names and empty volumes after a restart.',
        question: 'What is the difference between stateful sets and deployments in Kubernetes?',
        a: 'A Deployment can mount persistent volumes and a StatefulSet cannot',
        b: 'StatefulSets replace pods in parallel while Deployments do so in order',
        c: 'A StatefulSet gives each pod a stable name and its own volume',
        d: 'One treats pods as interchangeable, the other gives them identity',
        e: 'Deployments roll out faster because they skip the readiness check',
        f: 'A StatefulSet cannot be scaled once it has been created',
        mmr: 180,
        tags: ["DevOps & Infrastructure"],
        explanation: 'A Deployment treats pods as interchangeable, which is right for stateless replicas and wrong for ' +
            'a database, and is exactly the symptom in the scenario. A StatefulSet gives stable identity, stable ' +
            'storage and ordered start and stop. The near miss states the principle behind both. Options a, b and f ' +
            'all invert a real property.'
    },
    {
        setup: 'One request loads the same customer through two code paths and gets two objects that disagree.',
        question: 'What is the identity map pattern?',
        a: 'A pattern for mapping user accounts onto their access permissions',
        b: 'A pattern assigning every entity a globally unique identifier',
        c: 'A row read twice in one session returns the same object instance',
        d: 'Each record is loaded once and reused for the rest of the session',
        e: 'A shared instance of each entity held for the life of the process',
        f: 'A cache the repository consults before it queries the database',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"],
        explanation: 'One instance per row per session, so the two code paths in the scenario hold the same object and ' +
            'cannot diverge. Saving a query is a side benefit rather than the purpose. The near miss states the reuse. ' +
            'The scope is the important limit: per session, not per process, which is what option e gets wrong and why ' +
            'it is not a general cache.'
    },
    {
        setup: 'After a crash the database takes twenty minutes to start, replaying log records.',
        question: 'What is the purpose of database checkpoints?',
        a: 'To mark a point a transaction can be rolled back to later',
        b: 'To pause writes briefly so a consistent snapshot can be taken',
        c: 'Dirty pages are flushed to disk, bounding how much replay recovery needs',
        d: 'Writing pages out periodically shortens the work after a crash',
        e: 'To take a full backup of the database at a scheduled interval',
        f: 'To rebuild the indexes whose statistics have drifted out of date',
        mmr: 175,
        tags: ["Database & Data Persistence"],
        explanation: 'Recovery only has to replay from the last checkpoint, so checkpointing more often shortens the ' +
            'twenty minutes and costs steady write traffic while the system is healthy. That trade is the whole tuning ' +
            'decision. The near miss states the effect. Option a is a savepoint, which is a transaction-level feature ' +
            'with a similar name.'
    },
    {
        setup: 'One uploaded file must be processed by four independent handlers, then their results combined.',
        question: 'What is the difference between fan-out and fan-in messaging patterns?',
        a: 'Fan-out sends to one consumer while fan-in sends to many',
        b: 'Fan-in delivers each message once whereas fan-out duplicates it',
        c: 'Fan-out spreads one message to many; fan-in gathers many into one',
        d: 'One distributes work outward, the other collects results back',
        e: 'Fan-in consumes more memory because it must buffer every reply',
        f: 'Fan-out is only possible where a message queue is already in place',
        mmr: 175,
        tags: ["Distributed Systems & Microservices", "Architecture & Design Patterns"],
        explanation: 'The scenario is both halves in sequence, which is how they usually appear: fan out the work, fan ' +
            'in the results. The near miss names the two directions. The hard part is always the fan-in, because ' +
            'something has to know how many replies to expect and what to do when one never arrives.'
    },
    {
        setup: 'Your entity classes have grown save and load methods and now import the database driver.',
        question: 'What is the data mapper pattern?',
        a: 'A pattern for transforming data into charts and visual displays',
        b: 'A pattern where the entity knows how to save and load itself',
        c: 'A separate layer moves data between objects and storage, keeping both ignorant',
        d: 'The domain object has no knowledge of how it is persisted',
        e: 'A tool generating the SQL for each entity from its class definition',
        f: 'A collection-like interface hiding where the entities are stored',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Database & Data Persistence"],
        explanation: 'The mapper knows about both sides and neither side knows about the mapper, which is what lets the ' +
            'domain model be shaped by the business and the schema by the database. The near miss states the domain ' +
            'half. Option b is Active Record, the pattern in the scenario and the direct alternative. Option f is the ' +
            'Repository, which often sits in front of a mapper.'
    },
    {
        setup: 'A shared reporting table holds rows for many tenants and each must see only their own.',
        question: 'What is the purpose of database row-level security?',
        a: 'To encrypt each row separately so a leak exposes only one record',
        b: 'To grant or revoke access to whole tables on a per-user basis',
        c: 'To filter which rows each user may see, by policy',
        d: 'The same query returns different rows depending on who runs it',
        e: 'To split rows across partitions according to who owns them',
        f: 'To index the rows each user touches most for faster access',
        mmr: 175,
        tags: ["Database & Data Persistence"],
        explanation: 'The policy is applied by the database, so a query that forgets its tenant filter still returns ' +
            'only that tenant\'s rows. That is the value: the guarantee does not depend on every query being written ' +
            'correctly. The near miss describes the observable effect. Option b is ordinary table-level permissions, ' +
            'which cannot express within a table.'
    },
    {
        setup: 'A risky release should reach a small share of real users before everyone gets it.',
        question: 'What is the difference between blue-green and canary deployments?',
        a: 'Blue-green shifts traffic gradually while canary switches all at once',
        b: 'Canary needs two full environments where blue-green needs only one',
        c: 'Blue-green cuts everyone over at once; canary exposes a share first',
        d: 'One is an instant switch, the other a gradual increase',
        e: 'Canary consumes more resources because both versions run indefinitely',
        f: 'Blue-green necessarily involves a window of downtime at cutover',
        mmr: 175,
        tags: ["DevOps & Infrastructure"],
        explanation: 'Blue-green optimises for rollback speed and moves everyone together, so a defect reaches all ' +
            'users for however long it takes to notice. Canary optimises for blast radius and takes longer to complete. ' +
            'The scenario asks for canary. The near miss states the same pair. Blue-green has no downtime at cutover, ' +
            'which is one of its selling points, so option f is the confident wrong answer.'
    },
    {
        setup: 'Some documents in a library also support digital signing and most do not.',
        question: 'What is the extension object pattern?',
        a: 'A plugin architecture for adding features to a browser',
        b: 'A language feature letting methods be added to an existing type',
        c: 'An object exposes extra interfaces that clients can query for at runtime',
        d: 'New capabilities are attached without changing the original class',
        e: 'A wrapper adding behaviour around every call to the original object',
        f: 'A translation layer letting one interface satisfy a different contract',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'A client asks an object whether it supports an interface and uses it if the answer is yes, which ' +
            'keeps the base type small instead of adding methods most implementations must refuse. The near miss names ' +
            'the goal without the runtime query that delivers it. The cost is that the type system stops telling you ' +
            'what an object can do, so the check moves to runtime.'
    },
    {
        setup: 'The planner keeps choosing a sequential scan although you know an index would be faster.',
        question: 'What is the purpose of database query hints?',
        a: 'To leave a comment explaining to readers what a query does',
        b: 'To tell the engine which rows it should expect the query to return',
        c: 'To override the plan the optimiser would otherwise have chosen',
        d: 'To force a particular index or join strategy on the planner',
        e: 'To specify the format in which the result should be returned',
        f: 'To check the statement parses before it is actually executed',
        mmr: 175,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'A hint overrides the optimiser, and that is a decision frozen at the moment you wrote it. The ' +
            'near miss names the usual specific use. Treat it as a last resort: the planner adapts as data volumes and ' +
            'statistics change and your hint does not, so a hint that helps today is a plan that cannot improve. Check ' +
            'for stale statistics before reaching for one.'
    },
    {
        setup: 'A sequence of four dependent async calls is nested four levels deep and hard to follow.',
        question: 'What is the difference between async/await and callbacks?',
        a: 'Async/await runs concurrently whereas callbacks always run in sequence',
        b: 'Callbacks propagate errors to the caller while async/await swallows them',
        c: 'Async/await expresses the same asynchrony in a sequential-looking form',
        d: 'One reads top to bottom, the other nests each step',
        e: 'Callbacks are more reliable because no promise machinery is involved',
        f: 'Async/await consumes more memory since every step allocates a frame',
        mmr: 165,
        tags: ["Concurrency & Async Programming"],
        explanation: 'The same asynchrony, written differently: nothing about concurrency changes, only the shape of ' +
            'the code and how errors travel. That second part is the practical win, since await lets ordinary ' +
            'try and catch work where callbacks need an error argument checked at every level. The near miss describes ' +
            'the readability difference the scenario is suffering from.'
    },
    {
        setup: 'A framework must treat certain classes differently and they share no behaviour.',
        question: 'What is the marker interface pattern?',
        a: 'A pattern for highlighting the currently selected interface element',
        b: 'An interface holding only constants that implementors inherit',
        c: 'An interface with no members, used purely to tag a type',
        d: 'A type carries a fact about itself that code can test for',
        e: 'A field on the class recording which category it belongs to',
        f: 'A declaration attached above a class to carry metadata about it',
        mmr: 170,
        tags: ["Architecture & Design Patterns"],
        explanation: 'The interface declares nothing and exists so code can test whether a type implements it, which ' +
            'puts the fact in the type system where the compiler can see it. The near miss states that purpose. Option ' +
            'f describes annotations or attributes, which have largely replaced markers because they carry parameters ' +
            'and a marker cannot.'
    },
    {
        setup: 'A brief network blip makes one request fail, and retrying it immediately succeeds.',
        question: 'What is the purpose of database connection retry logic?',
        a: 'To measure how long the database takes to accept a connection',
        b: 'To open a second connection whenever the first becomes slow',
        c: 'To retry a transient failure rather than surface it',
        d: 'Brief network problems recover without the request failing',
        e: 'To spread new connections across the available database replicas',
        f: 'To encrypt the handshake so a retry cannot be intercepted',
        mmr: 165,
        tags: ["Database & Data Persistence", "DevOps & Infrastructure"],
        explanation: 'Transient is the word that bounds it: retrying helps a blip and makes a genuine outage worse by ' +
            'adding load to something already struggling. That is why retries need backoff, a cap, and ideally a ' +
            'circuit breaker above them. The near miss names the benefit without that limit, which is the part people ' +
            'skip when they add a retry loop.'
    },
    {
        setup: 'A deployment replaces pods and some in-flight requests return errors during the rollout.',
        question: 'What is the difference between graceful shutdown and forced shutdown?',
        a: 'A graceful shutdown completes sooner because nothing is waited on',
        b: 'A forced shutdown flushes buffers whereas a graceful one abandons them',
        c: 'A graceful shutdown finishes running work; a forced one stops now',
        d: 'One drains in-flight requests, the other kills the process',
        e: 'A forced shutdown preserves in-memory state for the next start',
        f: 'A graceful shutdown loses any request that was still in progress',
        mmr: 170,
        tags: ["DevOps & Infrastructure"],
        explanation: 'Stop taking new work, finish what is in hand, then exit, which is exactly what the scenario is ' +
            'missing. The near miss names draining. In practice this means handling the termination signal and ' +
            'failing readiness before liveness, so the platform stops routing before the process stops answering. ' +
            'Options b, e and f each invert a real property.'
    },
    {
        setup: 'Several specialised analysers each contribute partial results toward recognising a signal.',
        question: 'What is the blackboard pattern?',
        a: 'A pattern for presenting information on a shared team display',
        b: 'A pattern where components communicate through a central event bus',
        c: 'A shared store independent components read and write until solved',
        d: 'Specialists contribute to a common workspace rather than calling each other',
        e: 'A region of memory two processes map so both can read it',
        f: 'A broker that routes each message to the component that handles it',
        mmr: 180,
        tags: ["Architecture & Design Patterns"],
        explanation: 'No component calls another; each watches the shared store, contributes what it can, and the ' +
            'solution accumulates. That suits problems with no known solution path, which is why it appears in speech ' +
            'and image recognition. The near miss states the same arrangement. It differs from an event bus in that ' +
            'the shared state persists rather than messages passing through.'
    },
    {
        setup: 'One runaway analytical query holds resources for twenty minutes and blocks other work.',
        question: 'What is the purpose of database statement timeout?',
        a: 'To limit how long a connection may sit idle before being closed',
        b: 'To bound the time a client waits for a connection from the pool',
        c: 'To cancel a query exceeding the limit instead of holding resources',
        d: 'Runaway statements are killed rather than left to block others',
        e: 'To make the planner favour plans that complete inside the budget',
        f: 'To cache the result once a query has run for long enough',
        mmr: 165,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'A bound on execution converts an unbounded outage into one failed query. The near miss states the ' +
            'same. Note how it differs from its neighbours: an idle timeout closes unused connections and a connection ' +
            'timeout bounds the wait to obtain one, so a service that wants to stay responsive under database trouble ' +
            'usually sets all three.'
    },
    {
        setup: 'A computed dashboard total could be cached, and so could the pages the query reads.',
        question: 'What is the difference between application-level and database-level caching?',
        a: 'Application caching stores pages while database caching stores objects',
        b: 'Database caching must be invalidated manually and application caching not',
        c: 'One caches computed results, the other caches database pages',
        d: 'Application caching can skip the query entirely, which the other cannot',
        e: 'Database caching is distributed across nodes by default',
        f: 'Application caches outlive a restart whereas database caches do not',
        mmr: 170,
        tags: ["Performance & Optimization", "Architecture & Design Patterns"],
        explanation: 'They sit at different distances from the work: an application cache holds the finished answer and ' +
            'avoids the round trip entirely, while a buffer cache holds pages and still requires the query to run. The ' +
            'near miss names that consequence. The application cache saves more and is the one that has to solve ' +
            'invalidation, which is why the saving is not free.'
    },
    {
        setup: 'A per-request identifier must be reachable deep in a call stack without threading it through every argument.',
        question: 'What is the thread-specific storage pattern?',
        a: 'A scheme for allocating each thread its own region of the heap',
        b: 'A pattern where each thread owns a private copy of the whole object',
        c: 'A variable that looks global but holds a distinct value per thread',
        d: 'Each thread gets its own slot, so no locking is required',
        e: 'A primitive threads use to coordinate access to a shared value',
        f: 'A policy deciding how many threads the pool should keep alive',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Concurrency & Async Programming"],
        explanation: 'Global access with per-thread values, so nothing is shared and no locking is needed. The near ' +
            'miss names that consequence. Two cautions: values must be cleared when a pooled thread is reused, or one ' +
            'request sees another\'s identifier, and the pattern does not survive asynchronous code that moves between ' +
            'threads mid-request.'
    },
    {
        setup: 'Nobody remembers to run maintenance and tables slowly bloat until queries degrade.',
        question: 'What is the purpose of database autovacuum?',
        a: 'To delete rows automatically once they pass a retention threshold',
        b: 'To defragment the physical files so the tables occupy fewer pages',
        c: 'To reclaim dead rows and refresh statistics in the background',
        d: 'Maintenance runs on its own, so tables do not slowly bloat',
        e: 'To take scheduled backups without an administrator triggering them',
        f: 'To compress older partitions so historical data costs less to store',
        mmr: 170,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'The same work as a manual vacuum, triggered by thresholds rather than by a person, which is the ' +
            'point in the scenario. The near miss names the outcome. The failure to know about is autovacuum falling ' +
            'behind on a heavily updated table: it is tuned for a gentle background pace, and on a hot table that pace ' +
            'loses to the rate of dead rows.'
    },
    {
        setup: 'Loading fifty orders then reading each order\'s customer issues fifty-one queries.',
        question: 'What is the difference between the N+1 query problem and batch loading?',
        a: 'N+1 is the optimisation and batch loading the problem it replaces',
        b: 'Batch loading issues one query per row where N+1 issues one overall',
        c: 'N+1 queries once per row; batch loading fetches them all together',
        d: 'One makes a round trip per item, the other makes a single trip',
        e: 'Batch loading is slower because the single query returns more data',
        f: 'N+1 uses less memory, which is why some ORMs still default to it',
        mmr: 175,
        tags: ["Database & Data Persistence", "Performance & Optimization"],
        explanation: 'Fifty-one round trips become two, and the win is latency rather than data volume: each trip costs ' +
            'the network regardless of how little it returns. The near miss states the same in trips. Options a and b ' +
            'invert the pair. The reason it happens so often is that lazy loading makes each individual query ' +
            'invisible at the call site.'
    },
    {
        setup: 'An upload must be validated, resized, watermarked and stored, each step independent.',
        question: 'What is the pipes and filters pattern?',
        a: 'A pattern for filtering unwanted records out of an incoming feed',
        b: 'A pattern where each stage decides which stage should run next',
        c: 'A chain of independent stages each transforming and passing data',
        d: 'A chain where one step\'s output becomes the next step\'s input',
        e: 'A model where data flows continuously rather than in batches',
        f: 'A buffer holding work between a producer and its consumer',
        mmr: 175,
        tags: ["Architecture & Design Patterns"],
        explanation: 'Each stage knows only its input and output, so stages can be reordered, reused and tested alone, ' +
            'and the pipeline is assembled from outside. The near miss states the connection rule. Option b describes ' +
            'Chain of Responsibility, where stages route; here nothing routes, everything flows through. Unix pipelines ' +
            'are the canonical example.'
    },
    {
        setup: 'You are configuring how many replicas must confirm a write before your code proceeds.',
        question: 'What is the purpose of database write concern?',
        a: 'To decide which validation rules apply before a write is accepted',
        b: 'To set the isolation level a writing transaction will run under',
        c: 'To state how many nodes must confirm a write before acknowledgement',
        d: 'You choose how much durability to demand before returning success',
        e: 'To batch small writes together so the disk sees fewer operations',
        f: 'To check that written data conforms to the declared schema',
        mmr: 175,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"],
        explanation: 'It is a durability dial: acknowledge from one node and you are fast and can lose the write if ' +
            'that node dies, require a majority and you are slower and survive a failure. The near miss frames it as ' +
            'the choice you are making. This is the practical, per-operation face of the consistency trade rather than ' +
            'a property of the whole system.'
    },
    {
        setup: 'A row carries a number that increments on every update, and writes compare it before saving.',
        question: 'What is the difference between optimistic concurrency and version stamps?',
        a: 'They are competing strategies, and only one can be used at a time',
        b: 'Version stamps apply to rows while optimistic concurrency applies to tables',
        c: 'Optimistic concurrency is the strategy; a version stamp implements it',
        d: 'One is the approach, the other the mechanism that detects the clash',
        e: 'A version stamp holds a lock on the row until the write completes',
        f: 'Optimistic concurrency can only be built on wall-clock timestamps',
        mmr: 180,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'They are not alternatives at all, which is what option a gets wrong: the strategy is to detect ' +
            'conflicts at write time, and a version stamp is the usual way to detect them. The near miss states the ' +
            'same relationship. A hash or a last-modified value can play the same role, and a counter is preferred ' +
            'because wall-clock times can collide or move backwards.'
    },
    {
        setup: 'A request arrives to start a job that is already running, and queueing it would be wrong.',
        question: 'What is the balking pattern?',
        a: 'A pattern that converts a failure into an exception for the caller',
        b: 'A pattern that blocks the caller until the object becomes ready',
        c: 'A call on an object in the wrong state returns at once, doing nothing',
        d: 'The request is declined rather than queued when preconditions fail',
        e: 'A wrapper that retries the call until the state allows it through',
        f: 'A substitute result returned whenever the real operation cannot run',
        mmr: 175,
        tags: ["Architecture & Design Patterns", "Concurrency & Async Programming"],
        explanation: 'Returning immediately and doing nothing is the whole behaviour, and it suits requests that are ' +
            'pointless to repeat, such as starting an already-running job or saving an unchanged document. The near ' +
            'miss names the decision. Option b is the guarded suspension pattern, the alternative response to the same ' +
            'situation: wait instead of decline.'
    },
    {
        setup: 'A read must decide whether it may return a value that a later failure could roll back.',
        question: 'What is the purpose of database read concern?',
        a: 'To decide which columns a given reader is permitted to retrieve',
        b: 'To set how long a read may run before the server cancels it',
        c: 'To state how current and durable a read result must be',
        d: 'You choose how much staleness a read is willing to tolerate',
        e: 'To let the planner pick a cheaper plan when precision is unimportant',
        f: 'To keep frequent query results cached close to the reader',
        mmr: 175,
        tags: ["Database & Data Persistence", "Distributed Systems & Microservices"],
        explanation: 'The read side of the same dial as write concern: you can accept whatever the local node has, or ' +
            'demand data acknowledged by a majority and therefore safe from rollback. The near miss names the ' +
            'staleness half and misses the durability half, which is the part the scenario turns on.'
    },
    {
        setup: 'Two people open the same record in a web form and both save an hour later.',
        question: 'What is the difference between pessimistic offline lock and optimistic offline lock?',
        a: 'The pessimistic form is held in memory and the optimistic one in the database',
        b: 'An optimistic offline lock blocks other editors from opening the record',
        c: 'The pessimistic form reserves up front; the optimistic detects on save',
        d: 'One stops a second editor starting, the other stops them finishing',
        e: 'An optimistic offline lock cannot fail, since nothing is ever contended',
        f: 'The pessimistic form keeps no state between one request and the next',
        mmr: 185,
        tags: ["Architecture & Design Patterns", "Distributed Systems & Microservices", "Concurrency & Async Programming"],
        explanation: 'Offline means the lock spans several requests, which a database transaction cannot do, so the ' +
            'application has to hold it. Pessimistic tells the second person up front and needs an expiry, or a closed ' +
            'browser tab locks the record forever. Optimistic lets both work and disappoints one at save time. The near ' +
            'miss states when each intervenes.'
    },
    {
        setup: 'Requests must run in a controlled order rather than whenever each caller happens to arrive.',
        question: 'What is the scheduler pattern?',
        a: 'A component that stores upcoming events against dates and times',
        b: 'A pattern where each task decides for itself when it should run',
        c: 'A single object decides the order and timing in which requests run',
        d: 'Execution order is controlled centrally rather than by the callers',
        e: 'A framework for declaring recurring jobs with a cron expression',
        f: 'A primitive that invokes a callback once a delay has elapsed',
        mmr: 170,
        tags: ["Architecture & Design Patterns", "Concurrency & Async Programming"],
        explanation: 'One object owns the policy, so ordering rules live in a single place instead of being negotiated ' +
            'between callers. The near miss names that centralisation. Do not confuse the pattern with the everyday ' +
            'meaning of the word: a cron framework, option e, is a scheduler in the calendar sense and this is about ' +
            'controlling execution order in general.'
    },
    {
        setup: 'An order and its line items are edited together and locking each row separately is fiddly.',
        question: 'What is the purpose of database coarse-grained locks?',
        a: 'To take a lock whose boundaries the engine works out approximately',
        b: 'To hold a lock for a shorter time by narrowing what it covers',
        c: 'To cover a set of related objects with one lock',
        d: 'Fewer, larger locks mean less bookkeeping than many small ones',
        e: 'To raise throughput by letting more transactions run concurrently',
        f: 'To guarantee that a deadlock between two transactions cannot arise',
        mmr: 175,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'Locking the aggregate rather than each row means the group is protected as a unit and there is ' +
            'one lock to acquire and release. The near miss names the bookkeeping saving. The cost is the opposite of ' +
            'option e: coarser locks reduce concurrency, because a transaction interested in one line item now waits ' +
            'for the whole order.'
    },
    {
        setup: 'An UPDATE takes locks you never asked for, and elsewhere you write SELECT FOR UPDATE.',
        question: 'What is the difference between implicit and explicit locking?',
        a: 'Implicit locks are written by the developer and explicit ones inferred',
        b: 'Explicit locking happens inside a transaction and implicit outside one',
        c: 'Implicit locks come from the engine; explicit ones you request',
        d: 'One comes free with the statement, the other you request',
        e: 'Explicit locking is the safer choice in every situation',
        f: 'Implicit locking has been superseded by declarative isolation levels',
        mmr: 170,
        tags: ["Database & Data Persistence", "Concurrency & Async Programming"],
        explanation: 'Who asks is the difference. Implicit locks are why a plain UPDATE is already safe against a ' +
            'concurrent UPDATE, and explicit ones exist for the case the engine cannot infer: reading a row now with ' +
            'the intention of writing it later in the same transaction. The near miss states the same. Option a ' +
            'reverses the terms.'
    }
];
exports.default = midLevelDevQuestions;
