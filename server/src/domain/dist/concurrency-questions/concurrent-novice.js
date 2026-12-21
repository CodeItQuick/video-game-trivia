"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const concurrentNoviceQuestions = [
    {
        setup: 'A teammate expects most Java streams in large open-source projects to run in parallel.',
        question: 'What share of streams in 34 Java projects were parallel?',
        a: 'About half',
        b: 'Nearly all',
        c: 'About one percent',
        e: 'About a quarter',
        mmr: 100,
        tags: ['Performance & Scaling', 'Parallel Streams'],
        explanation: 'In 34 Java projects with 5.5 million lines, only about 1 percent of streams were parallel, and ' +
            'most streams were ordered. A large dynamic study of GitHub projects found that nearly 95 percent of ' +
            'executed streams ran sequentially. Developers rarely reach for parallel streams.'
    },
    {
        setup: 'Researchers classified 351 concurrency bug reports from five open-source projects by bug type.',
        question: 'Which type made up about half of them?',
        a: 'Lock deadlocks',
        b: 'Thread livelocks',
        c: 'Data races',
        e: 'Thread starvation',
        mmr: 100,
        tags: ['Races & Atomicity', 'Bug Types'],
        explanation: 'In 351 concurrency bugs from five open-source projects, data races were the most common type, ' +
            'about half of the reports. Livelock was the least common. The counts come from bug reports, so they show ' +
            'what developers report, not every bug that exists.'
    },
    {
        setup: 'A teammate says a lock misuse bug in mature C code like OpenSSL or Linux surfaces within weeks.',
        question: 'How long did confirmed lock misuses stay hidden on average?',
        a: 'A few weeks',
        b: 'About six months',
        c: 'Over seven years',
        e: 'About two years',
        mmr: 100,
        tags: ['Races & Atomicity', 'Latent Defects'],
        explanation: 'In systems code such as OpenSSL, the Linux kernel and PostgreSQL, confirmed lock misuses had ' +
            'hidden for 7.4 years on average. Interrupt deadlocks in Linux hid for almost ten years. A study of MySQL ' +
            'found that concurrency bugs can also corrupt data silently before any user sees a symptom.'
    },
    {
        setup: 'In two university courses, students named the cause of a concurrency bug, then tried to fix it with locks.',
        question: 'How many of them failed to remove the cause?',
        a: 'Almost none',
        b: 'Nearly all',
        c: 'About half',
        e: 'About a tenth',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Lock Placement'],
        explanation: 'In 216 exam answers from two university courses, students could name the cause of a ' +
            'concurrency issue, but about half failed to remove it. They tied locks to code rather than to the data, ' +
            'and they made critical sections too short. A lock is not a fix by itself.'
    },
    {
        setup: 'A teammate says most concurrency bugs, other than deadlocks, are fixed by adding a lock.',
        question: 'How were most fixed in MySQL, Apache and Mozilla?',
        a: 'Adding a lock',
        b: 'Removing the threads',
        c: 'Changing other code',
        e: 'Widening the lock',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Lock Fixes'],
        explanation: 'In 105 real bugs from MySQL, Apache, Mozilla and OpenOffice, about 73 percent of the ' +
            'non-deadlock concurrency bugs were not fixed by adding or changing locks. A lock is one fix among ' +
            'several, and usually not the one that developers chose. The study is from 2008.'
    },
    {
        setup: 'A teammate says Node.js code cannot race, because one thread runs every callback.',
        question: 'What were most studied Node.js concurrency bugs?',
        a: 'Memory leaks',
        b: 'Thread deadlocks',
        c: 'Atomicity violations',
        e: 'Torn writes',
        mmr: 100,
        tags: ['Async & Message Passing', 'Event Loop'],
        explanation: 'In 57 concurrency bugs from open-source Node.js applications, two thirds were atomicity ' +
            'violations across callbacks. One thread means that two callbacks never run at the same instant. It does ' +
            'not stop other callbacks from running between the steps of one operation.'
    },
    {
        setup: 'Your Java code calls containsKey, then put, on a ConcurrentHashMap, a thread-safe map.',
        question: 'What did a study of 28 Java projects find?',
        a: 'Safe by design',
        b: 'Only slower code',
        c: 'Common atomicity bugs',
        e: 'Compiler warnings',
        mmr: 100,
        tags: ['Races & Atomicity', 'Check-Then-Act'],
        explanation: 'In 28 open-source Java projects, a study found 282 buggy check-then-act uses of concurrent ' +
            'collections, and developers confirmed 60 of them. Each call on the map is atomic. Two calls in a row are ' +
            'not, so another thread can act between them.'
    },
    {
        setup: 'Each task in a fixed pool of eight threads submits a subtask to the same pool and waits.',
        question: 'What happens once all eight tasks are waiting?',
        a: 'The pool grows',
        b: 'Subtasks run inline',
        c: 'The pool deadlocks',
        e: 'Subtasks get rejected',
        mmr: 100,
        tags: ['Performance & Scaling', 'Thread Pools'],
        explanation: 'Every worker waits for a subtask that needs a free worker, so no work can finish. Models of ' +
            'real-time task pools and a bounded-buffer example show this deadlock. A static analyzer found 50 new ' +
            'thread pool misuses in open-source Java systems, and developers confirmed 24.'
    },
    {
        setup: 'Your hand-written flag code passes every test on x86 laptops, and you ship it to ARM servers.',
        question: 'What caused most of 58 real bugs of this kind?',
        a: 'Faulty chips',
        b: 'Memory leaks',
        c: 'Instruction reordering',
        e: 'Lock cycles',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Weak Memory'],
        explanation: 'In 58 real bugs of this kind from Linux and other open-source systems, 55 percent came from ' +
            'instruction-level reorderings that showed as stale reads or missed signals. x86 hides many of these ' +
            'reorderings, and weaker hardware such as ARM allows them. A pass on x86 says little about ARM.'
    },
    {
        setup: 'A teammate says that few open-source Java projects ever create threads or use locks.',
        question: 'What share of 2,227 Java projects used concurrency?',
        a: 'About a tenth',
        b: 'About a quarter',
        c: 'About three quarters',
        e: 'Almost none',
        mmr: 100,
        tags: ['Races & Atomicity', 'Prevalence'],
        explanation: 'In 2,227 open-source Java projects, 77 percent created threads or used concurrency control. ' +
            'Only 23 percent of those used the higher-level java.util.concurrent library. Concurrency is the normal ' +
            'case, and most of it uses low-level tools.'
    },
    {
        setup: 'A teammate says browser JavaScript cannot race, because one thread runs every event handler.',
        question: 'How many of 20 widely used web pages showed AJAX races?',
        a: 'None of them',
        b: 'Only one',
        c: 'Twelve of them',
        e: 'All twenty',
        mmr: 100,
        tags: ['Races & Atomicity', 'Web Event Races'],
        explanation: 'Testing of 20 widely used web pages found AJAX races in 12 of them. A study of 100 websites found more than a thousand initialization races, and many inspected ones led to uncaught exceptions or broken features. One thread does not fix the order in which events arrive.'
    },
    {
        setup: 'In one study, 237 undergraduates wrote the same program with fine-grained locks and again with transactions.',
        question: 'How many students made errors with the fine-grained locks?',
        a: 'About a tenth',
        b: 'Almost none',
        c: 'Over two thirds',
        e: 'About a third',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Transactions'],
        explanation: 'Of 237 undergraduates, more than 70 percent made synchronization errors with fine-grained locks, and less than 10 percent with transactions. The students still rated transactions harder to use than coarse locks. The subjects were students, not professional developers.'
    },
    {
        setup: 'A teammate says a misplaced lock in C systems code only costs a little speed.',
        question: 'What did a study of 203 confirmed lock misuses find?',
        a: 'Only slowdowns',
        b: 'No real harm',
        c: 'Security vulnerabilities',
        e: 'Only test failures',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Lock Security'],
        explanation: 'In 203 confirmed lock misuses in OpenSSL, the Linux kernel, PostgreSQL, MariaDB and others, misplaced or missing locks caused denial of service and memory corruption. Sixteen of them received CVE IDs. A second study found new interrupt deadlocks in Linux, and two of those received CVE IDs too.'
    },
    {
        setup: 'Researchers profiled lock waits in MySQL and six other lock-sensitive programs on a 64-core machine.',
        question: 'How many threads waited on one lock instance?',
        a: 'One or two',
        b: 'About five',
        c: 'More than forty',
        e: 'About ten',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Contention'],
        explanation: 'In seven lock-sensitive applications on a 64-core machine, including MySQL and Kyoto Cabinet, more than 40 threads waited for the same lock instance. In one key-value cache, 80 percent of the threads waited on average behind a global hash-table lock or the allocator lock. This is one study of server and benchmark programs.'
    },
    {
        setup: 'A teammate plans to replace the locks in a shared queue with a lock-free design to keep it simple.',
        question: 'How do lock-free library designers rate that design work?',
        a: 'Easier than locks',
        b: 'About the same',
        c: 'Much harder',
        e: 'Slightly harder only',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Lock-Free Design'],
        explanation: 'The designers of lock-free libraries state that lock-free algorithms are significantly more complex to design correctly than lock-based ones. That is their judgment from the libraries that they built. No study measured it in developers.'
    },
    {
        setup: 'Read-copy-update, or RCU, lets readers run without locks while writers publish new copies. It entered Linux in 2002.',
        question: 'How far had RCU spread in Linux eighteen years later?',
        a: 'One subsystem',
        b: 'Only networking',
        c: 'Most subsystems',
        e: 'Removed again',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'RCU Adoption'],
        explanation: 'RCU entered the Linux kernel in 2002 as a specialized technique. Within eighteen years it was in use in most subsystems of the kernel. This finding covers kernel code only, and the inventors of RCU wrote it.'
    },
    {
        setup: 'C and C++11 atomics let threads share variables with chosen ordering rules. A teammate says code that uses them is easy to get right.',
        question: 'What did a deeper checker find in atomics benchmarks?',
        a: 'No bugs anywhere',
        b: 'One rare bug',
        c: 'Bugs in all',
        e: 'Only slow code',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'C11 Atomics'],
        explanation: 'A tool that explores a larger part of the C and C++ memory model found bugs in every benchmark application that it checked, including bugs that other tools missed. The study used benchmark applications only. Code that uses C11 atomics is hard to get right.'
    },
    {
        setup: 'In 12 open-source Node.js applications, researchers traced promises that had no rejection handler.',
        question: 'What happened to exceptions raised inside those promises?',
        a: 'They were retried',
        b: 'They reached the caller',
        c: 'No code handled them',
        e: 'They were rethrown',
        mmr: 100,
        tags: ['Async & Message Passing', 'Promises'],
        explanation: 'A dynamic analysis of 12 open-source Node.js applications found common promise anti-patterns, including missing rejection handlers that silently ignore raised exceptions. A thesis found 15 undocumented missing handlers in 7 of 100 popular npm packages. An exception in such a promise becomes a rejection that no code handles.'
    },
    {
        setup: 'Researchers measured 138 JavaScript programs, over 5 million lines, in 2015, before async and await.',
        question: 'What share of function definitions took a callback?',
        a: 'About a fifth',
        b: 'About half',
        c: 'About a tenth',
        e: 'Nearly every one',
        mmr: 100,
        tags: ['Async & Message Passing', 'Callbacks'],
        explanation: 'In 138 JavaScript programs with over 5 million lines, about every tenth function definition took a callback. Most callbacks were nested, and more than half were asynchronous. The study is from 2015, before async and await were common.'
    },
    {
        setup: 'A teammate says TypeScript projects that use async and await no longer have asynchronous bugs.',
        question: 'What did 633 TypeScript bug reports show?',
        a: 'No async bugs',
        b: 'Only syntax bugs',
        c: 'Async bugs remain',
        e: 'Mostly async bugs',
        mmr: 100,
        tags: ['Async & Message Passing', 'Async Bugs'],
        explanation: 'In 633 bug reports from 16 open-source TypeScript repositories, asynchrony and event-handling bugs were 3.6 percent of the bugs. Asynchronous error handling was among the main fault themes. Language support for async and await did not remove this class of bug.'
    },
    {
        setup: 'An Android app runs its UI events on one main thread. A teammate says that rules out races.',
        question: 'What is the main source of Android concurrency errors?',
        a: 'Thread deadlocks',
        b: 'No such errors',
        c: 'Event-based races',
        e: 'Memory leaks',
        mmr: 100,
        tags: ['Async & Message Passing', 'Android Events'],
        explanation: 'Data races were prevalent in 15 Android apps, including Facebook, Twitter and K-9 Mail. A second study named event-based races the main source of Android concurrency errors and found about 30 true races per app in 20 apps. One main thread does not fix the order in which events run.'
    },
    {
        setup: 'In a survey, 102 programmers each described a recent bug and how long it took to reproduce and locate.',
        question: 'How did the concurrency bugs in that survey compare?',
        a: 'Common and quick',
        b: 'Rare and quick',
        c: 'Rare but slowest',
        e: 'Common and slowest',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Debugging Cost'],
        explanation: 'Of 102 programmers who reported a recent bug, 8.8 percent described a concurrency bug. Those bugs took the longest to reproduce and to locate, often several days. A 2007 Microsoft survey also found that most engineers met concurrency issues every month.'
    },
    {
        setup: 'Microsoft researchers interviewed 15 professional engineers about why concurrent code is hard to debug.',
        question: 'What did those engineers name as a main source?',
        a: 'Slow build tools',
        b: 'Poor log formats',
        c: 'Sequential reasoning mismatch',
        e: 'Too few cores',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Debugging Difficulty'],
        explanation: 'In interviews with 15 Microsoft engineers, the mismatch between sequential reasoning and concurrent execution was a main source of debugging difficulty. A study of Stack Overflow questions, a preprint, found irreproducible behavior among the hardest concurrency topics.'
    },
    {
        setup: 'Research tools can control thread schedules to hunt concurrency bugs. Tool builders described what most industrial teams do instead.',
        question: 'What is the usual industrial way to test concurrency?',
        a: 'Formal proofs only',
        b: 'Model checking tools',
        c: 'Reruns and stress',
        e: 'Controlled scheduling',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Industry Practice'],
        explanation: 'Tool builders at a university and at Microsoft state that the usual industrial practice is still to rerun tests or stress the system. That holds despite decades of research on controlled testing. Mature Java projects such as Kafka and Lucene were their example.'
    },
    {
        setup: 'Researchers compared concurrency bug reports with the other bug reports from the same five open-source projects.',
        question: 'How reproducible were concurrency bugs from their reports?',
        a: 'Never reproducible',
        b: 'Much less often',
        c: 'About the same',
        e: 'Much more often',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Reproducibility'],
        explanation: 'In 11,860 bug reports from five open-source projects, the 351 concurrency bugs differed from other bugs in severity and in fixing time. They were about as reproducible from their bug reports as the other bugs.'
    },
    {
        setup: 'A dynamic race detector such as ThreadSanitizer watches a program run and reports the races it sees.',
        question: 'Why do teams keep such detectors out of production?',
        a: 'They need licenses',
        b: 'They find nothing',
        c: 'They slow programs',
        e: 'They crash often',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Race Detectors'],
        explanation: 'Dynamic race detectors such as ThreadSanitizer slow a program by 2x to 20x, and they miss every race outside the runs they observe. At one company, tests ran about four times longer with the detector on. That cost keeps them in testing.'
    },
    {
        setup: 'Java virtual threads are cheap threads that the runtime schedules onto a few platform threads.',
        question: 'Which work did virtual threads speed up in benchmarks?',
        a: 'Parallel prime counts',
        b: 'Nothing measurable',
        c: 'Blocking I/O requests',
        e: 'Only tiny scripts',
        mmr: 100,
        tags: ['Performance & Scaling', 'Virtual Threads'],
        explanation: 'In an I/O-bound benchmark, virtual threads gave about 60 percent more throughput and lower latency. A Spring Boot portal at 2,000 users had no pool exhaustion errors on virtual threads. A parallel prime count ran slightly slower on them. Most of these benchmarks are small student or practitioner work.'
    },
    {
        setup: 'In a survey, 71 programmers, many with ten or more years of experience, rated parallel performance problems.',
        question: 'Which problem did they know best?',
        a: 'Lock convoys',
        b: 'Thread oversubscription',
        c: 'Lock contention',
        e: 'Thread undersubscription',
        mmr: 100,
        tags: ['Performance & Scaling', 'Developer Awareness'],
        explanation: 'In a survey of 71 participants, mostly professional programmers, lock contention was the most familiar parallel performance problem and the one met most often. Lock convoy was the least familiar. Under- and oversubscription were moderately common in real programs but not well recognized.'
    },
    {
        setup: 'Researchers studied 105 real non-deadlock concurrency bugs from MySQL, Apache, Mozilla and OpenOffice.',
        question: 'Which bug type do locks fail to express easily?',
        a: 'Atomicity violations',
        b: 'Lost updates',
        c: 'Order violations',
        e: 'Torn reads',
        mmr: 100,
        tags: ['Races & Atomicity', 'Order Violations'],
        explanation: 'In 105 real bugs from MySQL, Apache, Mozilla and OpenOffice, about one third of the non-deadlock bugs were order violations. One action had to happen before another. A lock makes steps exclusive, but it does not set their order, and transactional memory has the same limit. The study is from 2008.'
    },
    {
        setup: 'A teammate says the global interpreter lock (GIL), which lets one Python thread run at a time, makes threads safe.',
        question: 'What did a static analysis of CPython releases find?',
        a: 'No real bugs',
        b: 'Only free-threaded bugs',
        c: 'Bugs despite the GIL',
        e: 'Only rare deadlocks',
        mmr: 100,
        tags: ['Races & Atomicity', 'Python GIL'],
        explanation: 'A static analysis found 144 concurrency bugs in CPython releases, and 34 of them occurred in conventional builds with the GIL. A dynamic detector also found 29 races in the standard library test suite. The GIL protects the interpreter, not your multi-step operations. Removing it makes such races much more likely to show. The static study is a preprint.'
    },
    {
        setup: 'A race detector reports hundreds of event races on 26 client-side JavaScript sites. Harmful means it changes persistent browser or server state.',
        question: 'How many of those event races were harmful?',
        a: 'Nearly all',
        b: 'About half',
        c: 'A few percent',
        e: 'About a quarter',
        mmr: 100,
        tags: ['Races & Atomicity', 'Event Races'],
        explanation: 'On 26 sites, a detector found 19 harmful races against 621 benign ones, where harmful means that the race changes persistent browser or server state. Most races that earlier browser tools reported were harmless too. A raw race count overstates the harm, and the definition of harm decides the ratio.'
    },
    {
        setup: 'Researchers checked bug fixes in Linux, FreeBSD, OpenSolaris and a commercial OS, grouped by bug type.',
        question: 'How did concurrency fixes rank for correctness?',
        a: 'The best',
        b: 'About average',
        c: 'The worst',
        e: 'Never wrong',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Fix Quality'],
        explanation: 'In fixes for Linux, OpenSolaris, FreeBSD and a commercial OS, 39 percent of concurrency fixes were incorrect, the worst of the common bug types. Studies of open-source bug databases also found that a concurrency fix often needs several attempts or introduces a new concurrency bug.'
    },
    {
        setup: 'A teammate says every deadlock is two threads that take the same two locks in opposite order.',
        question: 'What else caused deadlocks in 12 real Java programs?',
        a: 'Nothing else',
        b: 'Garbage collection pauses',
        c: 'Condition variable waits',
        e: 'Compiler optimization bugs',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Condition Variables'],
        explanation: 'A dynamic analysis that models wait, notify and lock operations found 13 known and four new deadlocks in 12 real Java programs. Some of them involved condition variables, not only lock-order cycles. A detector that models only locks misses them.'
    },
    {
        setup: 'A deadlock analysis tool reports a potential deadlock in your Java service.',
        question: 'What do you do before you change the locks?',
        a: 'Rewrite the locking',
        b: 'Ignore the report',
        c: 'Confirm it first',
        e: 'Add a timeout',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Deadlock Reports'],
        explanation: 'Of 1,275 deadlock candidates in 4.5 million lines of Java, only 146 were real deadlocks. Static analyzers also produce many false positives. Confirm each report, for example by replaying it, before you change code. Replay classified 74 percent of the reports automatically in one study.'
    },
    {
        setup: 'A teammate says lock-free data structures always beat lock-based ones. Benchmarks ran one thread per core on 72 to 192 cores.',
        question: 'How did lock-free structures do with one thread a core?',
        a: 'Much faster',
        b: 'Ten times faster',
        c: 'No faster',
        e: 'Twice as fast',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Lock-Free Speed'],
        explanation: 'In tree, list and big-atomic benchmarks on 72 to 192 cores, lock-based structures were as fast as lock-free ones, or slightly faster, when each thread had its own core. Lock-free structures won under oversubscription or high contention. Lock-free is not always faster.'
    },
    {
        setup: 'A teammate says safe Rust code gets memory ordering on atomics right, because the compiler checks it.',
        question: 'What did researchers find in Rust\'s own standard library?',
        a: 'No atomic bugs',
        b: 'Only slow code',
        c: 'An ordering bug',
        e: 'Only style issues',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Rust Atomics'],
        explanation: 'In 2,883 atomic uses in real Rust applications, misused memory ordering caused 15 thread bugs and 150 performance issues. The Rust standard library itself had a weak-memory ABA bug. The compiler checks data races on plain values, not the ordering that you choose for an atomic.'
    },
    {
        setup: 'Read-copy-update (RCU) lets Linux kernel readers run without locks while writers copy and replace the data.',
        question: 'Which kernel workloads did RCU speed up most?',
        a: 'Write-heavy ones',
        b: 'Single-threaded ones',
        c: 'Read-mostly ones',
        e: 'Disk-bound ones',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'RCU Workloads'],
        explanation: 'In benchmarks by the inventor of RCU, read-mostly kernel workloads gained from tens of percent to an order of magnitude over traditional locking, with little or no rise in code complexity. Writers pay a substantial overhead, so the result does not cover write-heavy workloads.'
    },
    {
        setup: 'Many Java threads update one AtomicReference with compare-and-swap, which fails and retries if another thread wrote first.',
        question: 'What happens to throughput on that hot spot?',
        a: 'It scales linearly',
        b: 'It stays constant',
        c: 'It degrades badly',
        e: 'It roughly doubles',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'CAS Contention'],
        explanation: 'On Java classes that wrap AtomicReference, compare-and-swap degraded badly on a contended hot spot. Failed attempts congest the interconnect and slow the successful ones. A light software back-off layer greatly improved throughput under medium and high contention, at a small cost under low contention.'
    },
    {
        setup: 'A teammate says Go channels remove concurrency bugs. Researchers then studied 171 bugs in Docker, Kubernetes, gRPC and others.',
        question: 'What share of them were specific to Go?',
        a: 'None of them',
        b: 'About a tenth',
        c: 'More than half',
        e: 'All of them',
        mmr: 100,
        tags: ['Async & Message Passing', 'Go Channels'],
        explanation: 'In 171 concurrency bugs from Docker, Kubernetes, gRPC and three more Go systems, more than half were specific to Go, and channel misuse caused many blocking bugs. Tools later found hundreds of new channel bugs, and one monorepo held 857 goroutine leaks. Message passing does not remove concurrency bugs.'
    },
    {
        setup: 'Researchers read 1,378 open-source C# apps for fire-and-forget calls, async calls that no code awaits.',
        question: 'What share of async methods held such calls?',
        a: 'Almost none',
        b: 'Nearly all',
        c: 'About a fifth',
        e: 'About two thirds',
        mmr: 100,
        tags: ['Async & Message Passing', 'Async Misuse'],
        explanation: 'In 1,378 open-source C# apps, fire-and-forget calls appeared in 19 percent of async methods and in 76 percent of the apps. Needless async methods and captured contexts that can deadlock were common too. A preprint on Python found the same kind of defects in 24 of 29 frameworks.'
    },
    {
        setup: 'A teammate says months of stress testing prove a service free of concurrency bugs.',
        question: 'What did systematic testing find in long-stressed Microsoft systems?',
        a: 'Nothing new',
        b: 'Only test bugs',
        c: 'New concurrency bugs',
        e: 'Only slow paths',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Stress Testing'],
        explanation: 'Systematic testing, which controls the order in which threads run, found bugs in Microsoft systems that had been stress-tested for months. The same held for Azure services, open-source systems and mature Java projects. Stress testing gives inadequate and unpredictable coverage of interleavings.'
    },
    {
        setup: 'A controlled random scheduler picks which thread runs next at random. Researchers ran it on 49 benchmark programs.',
        question: 'How did that simple scheduler compare with smarter techniques?',
        a: 'Found none',
        b: 'Far behind',
        c: 'Close behind',
        e: 'Found every bug',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Random Scheduling'],
        explanation: 'On 49 benchmark programs, even a naive controlled random scheduler found most of the concurrency bugs, close to the schedule-bounding techniques. A probabilistic technique with depth three found the most. Simple controlled scheduling is a cheap first step.'
    },
    {
        setup: 'Your C++ program passes a clean ThreadSanitizer run. Researchers had tested four tools on 1,500 injected bugs.',
        question: 'What does one clean tool run tell you?',
        a: 'No bugs remain',
        b: 'No races exist',
        c: 'Little about safety',
        e: 'Code is proven',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Clean Runs'],
        explanation: 'Researchers injected 1,500 bugs, modeled on 122 real ones, into 15 C and C++ programs. Four concurrency tools, including ThreadSanitizer, and a fuzzer still missed most of them. A clean run of one tool says little about the code. The bugs were synthetic, and the tools are at an early stage.'
    },
    {
        setup: 'False sharing is when threads write different variables on one cache line. Researchers removed it from affected programs.',
        question: 'What speedup did removing false sharing give?',
        a: 'About 5 percent',
        b: 'No measurable change',
        c: '12x to 16x',
        e: 'A small slowdown',
        mmr: 100,
        tags: ['Performance & Scaling', 'False Sharing'],
        explanation: 'False sharing can degrade multithreaded performance by up to an order of magnitude. Removing it gave 12x to 16x speedups in affected benchmark and research programs. Mature programs often pad their data against it already, so a tuned program rarely shows such a gain.'
    },
    {
        setup: 'A teammate grows a Python thread pool from 32 to 2,048 threads, hoping for more throughput.',
        question: 'What happened to tail latency at 2,048 threads?',
        a: 'Several times lower',
        b: 'About the same',
        c: 'Several times higher',
        e: 'Slightly lower',
        mmr: 100,
        tags: ['Performance & Scaling', 'Pool Size'],
        explanation: 'A Python pool lost 40.2 percent of its peak throughput at 2,048 threads against an optimum of 32, and its P99 latency was 2.0x to 4.8x higher. Tuned thread counts also beat maximum thread counts in 20 OpenMP applications. The Python result involves the GIL.'
    },
    {
        setup: 'A teammate says a low-pause garbage collector guarantees low request latency for a Java service.',
        question: 'What did low-pause collectors cost compared with stop-the-world ones?',
        a: 'Less CPU',
        b: 'No extra cost',
        c: 'More CPU',
        e: 'Less memory',
        mmr: 100,
        tags: ['Performance & Scaling', 'Garbage Collection'],
        explanation: 'In a comparison of five OpenJDK 17 collectors, the low-pause collectors used more CPU, and they sometimes gave worse application latency than stop-the-world collectors. A study on Lucene found the same pattern. A low pause time does not guarantee low latency.'
    },
    {
        setup: 'A static race detector reads code without running it. Researchers ran a recent one on Linux, Redis and Firefox Android.',
        question: 'What did it find in every codebase evaluated?',
        a: 'No real races',
        b: 'Only known races',
        c: 'New real races',
        e: 'Only false alarms',
        mmr: 100,
        tags: ['Races & Atomicity', 'Static Detection'],
        explanation: 'Static race detection works on large industrial code. A recent detector found new races in every codebase evaluated, and developers confirmed or fixed more than 40 of them. The codebases included Linux, Redis and Firefox Android.'
    },
    {
        setup: 'One large company tracked the data races that its codebase kept producing over 18 months.',
        question: 'About how many races arrived in that time?',
        a: 'About ten',
        b: 'About forty',
        c: 'About four hundred',
        e: 'About four thousand',
        mmr: 100,
        tags: ['Races & Atomicity', 'Race Arrival'],
        explanation: 'At one company, 404 data races arrived over 18 months. A tool that pairs program analysis with a language model made patches for 224 of them, and developers accepted 193. New races keep arriving in a large codebase.'
    },
    {
        setup: 'Researchers tested concurrent classes from the Java standard library under many thread schedules.',
        question: 'How often did one violation show in those executions?',
        a: 'In most runs',
        b: 'In about half',
        c: 'Tens in millions',
        e: 'In every run',
        mmr: 100,
        tags: ['Races & Atomicity', 'Library Bugs'],
        explanation: 'Systematic testing found a bug in Java\'s ConcurrentLinkedDeque and a liveness bug in AbstractQueuedSynchronizer. A preprint on JDK objects found that a violation can show in only tens of executions out of millions. A rare bug passes almost every ordinary test run.'
    },
    {
        setup: 'Six student teams built search engines with fine-grained locks or with transactions. Experts then inspected the code.',
        question: 'How many locks did the lock teams use?',
        a: 'One global lock',
        b: 'About ten',
        c: 'Up to thousands',
        e: 'Exactly two',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Lock Granularity'],
        explanation: 'In code inspections of six student teams\' search engines, the teams that used locks used up to thousands of them. Experts found that code harder to understand than transactional code that did the same job.'
    },
    {
        setup: 'On a Google Pixel 8 phone, low-priority threads blocked the UI thread, which draws the screen.',
        question: 'For how long was the UI thread blocked at worst?',
        a: 'About a microsecond',
        b: 'About a millisecond',
        c: 'About 200 milliseconds',
        e: 'About a minute',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Priority Inversion'],
        explanation: 'On a Google Pixel 8, a preprint measured the UI thread blocked for up to 210 ms by lower-priority threads. Priority inversions correlated strongly with janky frames. Priority inversion is not only a real-time problem.'
    },
    {
        setup: 'A small test across operating systems compared Java\'s ReentrantLock with synchronized and ReentrantReadWriteLock.',
        question: 'How did ReentrantLock do in that test?',
        a: 'Slowest and steady',
        b: 'Never the fastest',
        c: 'Fastest but variable',
        e: 'Always tied',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Java Locks'],
        explanation: 'A small cross-OS test found ReentrantLock fastest on average but the most variable. Collection benchmarks with 10 to 100 threads found that synchronized won some read and write mixes and ReentrantLock others. No Java lock is uniformly fastest.'
    },
    {
        setup: 'Lock-free code must free removed nodes safely. Automatic reference counting was long argued too slow for it.',
        question: 'Before one recent library, what gap to epoch-based reclamation remained?',
        a: 'About 100x slower',
        b: 'No gap left',
        c: 'Up to 2x',
        e: 'About 10x slower',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Reference Counting'],
        explanation: 'Automatic reference counting for lock-free code was long argued to be too slow. A recent C++ library matches hazard pointers and, in many cases, the fastest manual reclamation schemes. Before it, a gap of up to 2x to epoch-based reclamation remained. The benchmarks are by the authors of the technique.'
    },
    {
        setup: 'Lock-free code can free memory by quiescent-state, epoch or hazard-pointer reclamation. A 2007 study compared all three fairly.',
        question: 'Which single change could alter the fastest scheme?',
        a: 'The code editor',
        b: 'The source license',
        c: 'The data structure',
        e: 'Nothing, one won',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Reclamation Schemes'],
        explanation: 'The first fair comparison of quiescent-state, epoch and hazard-pointer reclamation found that no scheme is best everywhere. The data structure, the workload and the execution environment each changed which scheme was fastest. The study used 2007 hardware.'
    },
    {
        setup: 'A benchmark on x86-64 processors timed atomic operations on cache lines in different states.',
        question: 'How much did core choice change atomic latency?',
        a: 'Not at all',
        b: 'About tenfold',
        c: 'About 1.5x',
        e: 'About 100x',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Atomic Cost'],
        explanation: 'On x86-64 processors from K10 to Westmere-EP, core choice and cache-line state changed atomic latency by about 1.5x and 1.3x on average. Tuning them raised throughput by 1.1x to 7.2x. An atomic costs more or less depending on where its cache line sits.'
    },
    {
        setup: 'A teammate says the actor model, where actors share no memory and exchange messages, removes concurrency bugs.',
        question: 'Which bugs do actor programs largely avoid?',
        a: 'Logic errors',
        b: 'Every bug',
        c: 'Low-level races',
        e: 'Protocol errors',
        mmr: 100,
        tags: ['Async & Message Passing', 'Actors'],
        explanation: 'A study of 186 Akka bugs from Stack Overflow and GitHub found that actor programs avoid low-level data races but have their own concurrency bugs. Most of them were logic errors. The actor model does not remove concurrency bugs.'
    },
    {
        setup: 'Researchers compared async/await in seven runtimes, including C#, JavaScript, Python asyncio and Rust Tokio.',
        question: 'Which design decisions did the runtimes disagree on?',
        a: 'Keyword spelling only',
        b: 'Error message text',
        c: 'Call start, cancellation',
        e: 'None of them at all',
        mmr: 100,
        tags: ['Async & Message Passing', 'Async Semantics'],
        explanation: 'Researchers compared seven runtimes: C#, JavaScript, Swift, Python asyncio, Trio, Rust Tokio and Smol. They disagreed on when an async call starts and on what happens on cancellation, so the same pseudocode printed different outputs. This was shown by construction, not measured in developers.'
    },
    {
        setup: 'Android race detectors report many event races. Some detect races on low-level memory accesses.',
        question: 'What does low-level access detection produce?',
        a: 'No reports',
        b: 'Missed crashes',
        c: 'Many false positives',
        e: 'Only real races',
        mmr: 100,
        tags: ['Async & Message Passing', 'Android Races'],
        explanation: 'Across 16 Android apps, only 3 percent of reported races were harmful after verification and replay. Detection on low-level memory accesses gives many false positives, so a detector must check high-level operations.'
    },
    {
        setup: 'Researchers mapped the published studies of concurrent software testing techniques in 2018.',
        question: 'What did the study find those techniques lack?',
        a: 'A published paper',
        b: 'A described method',
        c: 'Empirical validation',
        e: 'A stated purpose',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Evidence Base'],
        explanation: 'A systematic mapping study published in 2018 found that concurrent software testing techniques lack empirical validation. Controlled experiments were rare. Claims about which technique works best rest on thin evidence.'
    },
    {
        setup: 'Researchers searched 70,438 CVE records from 2014 to 2018 for concurrency keywords.',
        question: 'About how many of those records matched?',
        a: 'About 35,000',
        b: 'About 7,000',
        c: 'About 200',
        e: 'About 70,000',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Fuzzing'],
        explanation: 'Only 202 of 70,438 CVE records from 2014 to 2018 matched concurrency keywords, and the drivers on Google\'s OSS-Fuzz platform all run single-threaded. A keyword match is a rough floor, not a classification. The source is a preprint.'
    },
    {
        setup: 'Coyote is a Microsoft tool that controls the order in which C# tasks run during tests.',
        question: 'About how many times was Coyote downloaded?',
        a: 'About a hundred',
        b: 'About a thousand',
        c: 'About a million',
        e: 'About a billion',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Industrial Use'],
        explanation: 'The Coyote tool was downloaded about a million times and is used routinely to test Azure infrastructure services. The tool builders report this, not an independent survey. Elsewhere, rerun and stress testing remain the usual practice.'
    },
    {
        setup: 'Cassandra, HBase and Solr shared machines between tenants. Their garbage collectors ran concurrent threads.',
        question: 'What did those collector threads compete with?',
        a: 'The disk',
        b: 'Nothing at all',
        c: 'Worker threads',
        e: 'The network',
        mmr: 100,
        tags: ['Performance & Scaling', 'Garbage Collection'],
        explanation: 'In Cassandra, HBase and Solr in a multi-tenant setting, garbage collection was a major source of tail latency. Concurrent collector threads competed with worker threads. A study on Lucene found the same.'
    },
    {
        setup: 'A NUMA node is one socket and its nearby memory. Linux locks were changed to keep ownership on one node.',
        question: 'What did that give on some file system operations?',
        a: 'A small slowdown',
        b: 'No change',
        c: 'Up to 4.7x',
        e: 'Up to 2 percent',
        mmr: 100,
        tags: ['Performance & Scaling', 'NUMA Locks'],
        explanation: 'On 120 cores, NUMA-aware variants of the Linux kernel mutex and read-write semaphore gave 1.2x to 1.6x on real applications and up to 4.7x on some file system operations. A compact NUMA-aware lock matched MCS on one thread and beat it under contention. These are the lock designers\' own evaluations.'
    },
    {
        setup: 'Researchers looked at why developers changed synchronization code in server programs.',
        question: 'What share of those fixes targeted performance?',
        a: 'Hardly any fixes',
        b: 'Nearly all fixes',
        c: 'Over a fifth',
        e: 'Roughly a half',
        mmr: 100,
        tags: ['Performance & Scaling', 'Over-Synchronization'],
        explanation: 'Performance issues caused more than 22 percent of synchronization fixes in server programs. A tool that ran at 2.3 percent overhead found over-synchronization issues, and fixing them gave 2.5 to 42 percent speedups. Synchronization causes performance bugs as well as correctness bugs.'
    },
    {
        setup: 'Researchers collected every kind of C and C++ data race that the literature calls benign.',
        question: 'How many kinds can compilers or hardware break?',
        a: 'None of them',
        b: 'Only one kind',
        c: 'Every single kind',
        e: 'About half the kinds',
        mmr: 100,
        tags: ['Races & Atomicity', 'Benign Race Kinds'],
        explanation: 'A source-level data race has no defined meaning in C and C++. Researchers showed that every kind of race the literature calls benign can break under a legal compiler transformation or on other hardware. The result comes from constructed examples, not from a count across programs.'
    },
    {
        setup: 'Dirty COW was a race condition vulnerability in the Linux kernel.',
        question: 'How long did Dirty COW go unnoticed?',
        a: 'Several hours',
        b: 'Several days',
        c: 'Several years',
        e: 'Several weeks',
        mmr: 100,
        tags: ['Races & Atomicity', 'Hidden Kernel Exploits'],
        explanation: 'A study of Linux race condition CVEs, a preprint, reports that Dirty COW went unnoticed for years. Kernel races keep producing exploitable vulnerabilities, including privilege escalation. A race that hides for years can still be found and exploited.'
    },
    {
        setup: 'A Linux kernel function checks a value, then uses it, and another thread changes the value in between.',
        question: 'What kind of concurrency bug is that check-then-use?',
        a: 'An order violation',
        b: 'A lock deadlock',
        c: 'An atomicity violation',
        e: 'A thread livelock',
        mmr: 100,
        tags: ['Races & Atomicity', 'Check-Then-Use Kind'],
        explanation: 'A study of Linux kernel patches found that kernel races are the most common root cause of time-of-check to time-of-use bugs. These bugs are atomicity violations. The check and the use must happen as one step, and another thread runs between them.'
    },
    {
        setup: 'A study found that idle-time call stacks do not show which lock causes contention, but blaming the lock holder does.',
        question: 'What limits how far that profiling result reaches?',
        a: 'It used only Java code',
        b: 'It ran on one phone',
        c: 'It tested one HPC code',
        e: 'It measured no overhead',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Idle Profiling Limits'],
        explanation: 'Three profiling strategies were compared on one quantum chemistry code with 65 million distinct locks. Idle-time call stacks failed to give insight, and blaming the lock holder showed the cause at no more than 5 percent overhead. One study of one HPC application does not show how far the result reaches.'
    },
    {
        setup: 'A reader-writer lock keeps one shared reader indicator, which every reader updates when it enters.',
        question: 'What slows that lock under read-heavy load?',
        a: 'Disk contention',
        b: 'Reader deadlocks',
        c: 'Coherence traffic',
        e: 'Compiler reordering',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Reader Indicator Cost'],
        explanation: 'Readers do not exclude each other, but each one writes the shared reader indicator. Lock designers measured that this indicator creates cache coherence traffic between cores under read-dominated loads. One of the three sources is a preprint. The scalable fixes spread the indicator out and use more memory.'
    },
    {
        setup: 'A teammate proposes transactional memory, which runs critical sections as transactions.',
        question: 'Besides some deadlocks, what else did it leave unfixed in one study?',
        a: 'Short critical sections',
        b: 'Simple atomicity bugs',
        c: 'Long critical sections',
        e: 'Unprotected counters',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Transactional Memory Limits'],
        explanation: 'In a study of bugs from three concurrent programs, an analysis found that transactional memory fails to fix 29 percent of them. The unfixed bugs included long critical sections and deadlocks that involve condition variables and I/O. Transactions are not a fix for every concurrency bug.'
    },
    {
        setup: 'A testing tool checks C and C++ compilers for concurrency bugs. Arm runs it in industry regression testing.',
        question: 'What did that tool find at Arm?',
        a: 'No bugs at all',
        b: 'Only known bugs',
        c: 'Bugs others missed',
        e: 'Only crash bugs',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Compiler Bugs at Arm'],
        explanation: 'Mainstream compilers miscompile concurrent code against their own memory model. A tool deployed in regression testing at Arm found such bugs that other techniques missed. The bugs show only when the compiled code runs beside other threads. Counts of such bugs are not given.'
    },
    {
        setup: 'Lock-free code can free removed nodes with hazard pointers or with an epoch scheme.',
        question: 'How much faster was a signal-based epoch scheme on average?',
        a: 'No faster',
        b: 'About 5 percent',
        c: 'About 75 percent',
        e: 'About tenfold',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Epoch Speed Margin'],
        explanation: 'A signal-based epoch scheme beat a highly efficient hazard pointer implementation by 75 percent on average. Hazard pointers are slower because each protected read must publish a reservation and fence it before use. Epochs buy that speed with unbounded memory when a thread stalls.'
    },
    {
        setup: 'Benchmarks timed atomic instructions, such as compare-and-swap, one at a time on four processor families.',
        question: 'What did those atomics prevent the processor from doing?',
        a: 'Using the cache',
        b: 'Reading main memory',
        c: 'Overlapping other instructions',
        e: 'Lowering clock speed',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'No Instruction Overlap'],
        explanation: 'Instruction-level benchmarks on Haswell, Xeon Phi, Ivy Bridge and Bulldozer found that atomic instructions allowed no instruction-level parallelism. Compare-and-swap and fetch-and-add had comparable latency as single instructions. Inside a data structure, CAS costs more because its retry loop wastes work.'
    },
    {
        setup: 'A study counted the memory and concurrency vulnerabilities among 433 in the Rust ecosystem.',
        question: 'What share of them sat in unsafe code?',
        a: 'None of them',
        b: 'About a tenth',
        c: 'About three quarters',
        e: 'About a third',
        mmr: 100,
        tags: ['Async & Message Passing', 'Unsafe Rust Share'],
        explanation: 'Of the memory and concurrency vulnerabilities among 433 in the Rust ecosystem, 77 percent sat in unsafe code. Data races still occur in safe Rust code too. A memory-safe language does not remove concurrency bugs.'
    },
    {
        setup: 'Across 20 Android apps, a dynamic race detector missed most of the true event races that a static detector found.',
        question: 'Why did the dynamic detector miss them?',
        a: 'It ran far too slowly',
        b: 'It skipped the UI thread',
        c: 'It saw only triggered events',
        e: 'It ignored all callbacks',
        mmr: 100,
        tags: ['Async & Message Passing', 'Dynamic Detector Count'],
        explanation: 'A static detector found an average of 29.5 true races per app with 3.5 false positives. The dynamic detector found 4 and missed 25.5 races per app, because it sees only the events that a run triggers. The tool authors ran this one study.'
    },
    {
        setup: 'Actors in Erlang and Scala share no memory and only exchange messages.',
        question: 'Besides deadlocks, which actor bug did a taxonomy list?',
        a: 'Priority inversions',
        b: 'Lock convoy stalls',
        c: 'Message order violations',
        e: 'Cache line misses',
        mmr: 100,
        tags: ['Async & Message Passing', 'Message Order Bugs'],
        explanation: 'A taxonomy of actor concurrency bugs from the literature lists communication deadlocks, message order violations and memory inconsistencies in languages such as Erlang and Scala. Tools focus on communication deadlocks and protocol violations. The taxonomy is not a count of how often each bug occurs.'
    },
    {
        setup: 'Researchers compared controlled concurrency testing with chaos scheduling and a model checker on 53 known Java bugs.',
        question: 'What share did chaos scheduling and the model checker find?',
        a: 'Nearly all',
        b: 'Almost none',
        c: 'About half',
        e: 'About a tenth',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Chaos Scheduling Recall'],
        explanation: 'On 53 known bugs from two Java benchmark suites, one controlled testing platform found 87 percent. Chaos scheduling and a model checker found 49 to 51 percent. The platform also found 18 new bugs in Kafka, Lucene and Guava.'
    },
    {
        setup: 'A bounded model checker tested libcds, a concurrent C++ library with more than 2,500 GitHub stars.',
        question: 'What did the checker find in libcds?',
        a: 'Nothing at all',
        b: 'Only slow code',
        c: 'An unknown bug',
        e: 'Only style issues',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Bug in libcds'],
        explanation: 'Bounded model checking of C and C++ concurrent libraries found an unknown bug in libcds. Structures known to be linearizable under sequential consistency failed under weak memory, with counterexamples of 4 to 7 calls. This is one tool and one study.'
    },
    {
        setup: 'Older record and replay systems for multithreaded programs were too slow to leave on in production.',
        question: 'What overhead did those older systems cost?',
        a: 'About 1 percent',
        b: 'About 3 percent',
        c: 'More than tenfold',
        e: 'About 10 percent',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Older Replay Overhead'],
        explanation: 'Older record and replay systems cost more than 10x. iReplayer averaged 3 percent overhead on C and C++ programs, and Castor ran in production in a commercial Go service. These figures are from the tool authors\' own benchmarks.'
    },
    {
        setup: 'On AMD 32-core and Intel 40-core machines, five kernel workloads got slower as cores were added.',
        question: 'For how many did new lock schemes remove the collapse?',
        a: 'None of them',
        b: 'One of five',
        c: 'Four of five',
        e: 'Two of five',
        mmr: 100,
        tags: ['Performance & Scaling', 'Collapse Fix Rate'],
        explanation: 'Under heavy lock contention, adding cores lowered total throughput in Linux kernel workloads. New lock schemes removed the collapse for four of five collapsing workloads. Changes to the lock admission or wait policy can remove such a collapse. The evidence is mostly kernel and microbenchmark code.'
    },
    {
        setup: 'A study fixed the kernel sleep and wakeup path, and busy-waiting, for programs with more threads than cores.',
        question: 'What did busy-waiting applications gain against vanilla Linux?',
        a: 'No change',
        b: 'About 5 percent',
        c: 'Up to 19x',
        e: 'A slowdown',
        mmr: 100,
        tags: ['Performance & Scaling', 'Busy-Wait Fix Gain'],
        explanation: 'A direct context switch costs about 1 to 2 microseconds on modern processors. The drastic slowdowns under oversubscription come from the kernel sleep and wakeup path and from busy-waiting. The study\'s fixes gave up to 77 percent for blocking applications and 19x for busy-waiting ones.'
    },
    {
        setup: 'An automated refactoring made 57 of 157 candidate Java streams parallel, where that was safe.',
        question: 'What average speedup did those refactored streams gain?',
        a: 'No speedup',
        b: 'About 1.1x',
        c: 'About 3.5x',
        e: 'About 50x',
        mmr: 100,
        tags: ['Performance & Scaling', 'Refactored Stream Speedup'],
        explanation: 'In 11 Java projects, 57 of 157 candidate streams were safe and fit to run in parallel. Those gained an average speedup of 3.49. Parallelizing streams pays only where the stream is safe and suited to it.'
    },
    {
        setup: 'In 105 real concurrency bugs, about 92 percent needed an order among four or fewer memory accesses.',
        question: 'What does that mean for a tester that forces access orders?',
        a: 'It must try every order',
        b: 'It needs a huge bound',
        c: 'A small bound finds most',
        e: 'It finds almost none',
        mmr: 100,
        tags: ['Races & Atomicity', 'Small Bound Payoff'],
        explanation: 'In 105 real concurrency bugs from open-source programs, about 92 percent needed an order among no more than four memory accesses. So a tester that forces orders among a few accesses at a time can expose most of them, without trying every interleaving.'
    },
    {
        setup: 'About 28 percent of 200 real Linux kernel concurrency bugs appeared only when a specific interrupt occurred.',
        question: 'How well do existing discovery tools catch those interrupt bugs?',
        a: 'Catch them all',
        b: 'Catch most early',
        c: 'Often overlook them',
        e: 'Report only them',
        mmr: 100,
        tags: ['Races & Atomicity', 'Interrupt Bug Tools'],
        explanation: 'A study of 200 real Linux kernel concurrency bugs found that about 28 percent appeared only under a specific interrupt. The study says that existing discovery tools often overlook these bugs. Nearly half of the bugs sat in device drivers.'
    },
    {
        setup: 'Static race detectors ran on large Java programs and reported tens to hundreds of bugs nobody knew about.',
        question: 'How many of those reports were false alarms?',
        a: 'Most of them were',
        b: 'Every one of them',
        c: 'Few of them were',
        e: 'About half of them',
        mmr: 100,
        tags: ['Races & Atomicity', 'Static Detector Precision'],
        explanation: 'Static race detectors on Java programs found tens to hundreds of previously unknown bugs with few false alarms. Static detection is practical on large codebases, and developers fix much of what it reports.'
    },
    {
        setup: 'A static deadlock detector commented on code reviews, and developers fixed about 54 percent of its reports.',
        question: 'What limits how far that fix rate reaches?',
        a: 'One tiny program',
        b: 'Only student code',
        c: 'One company\'s Android apps',
        e: 'Only one week',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Detector Scope'],
        explanation: 'The 54 percent fix rate comes from Android Java apps at one company, over two years. It shows that static deadlock detection at code review can work at industrial scale. It does not say how other companies or languages fare.'
    },
    {
        setup: 'Researchers tested 28 lock algorithms on 40 applications and four multicore machines.',
        question: 'Besides throughput, what did they measure?',
        a: 'Code size only',
        b: 'Compile time only',
        c: 'Energy, tail latency',
        e: 'Lines of code',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Lock Study Measures'],
        explanation: 'The lock studies measured throughput, energy and tail latency on multicore machines. No lock was the best everywhere, and every optimized lock harmed some applications. Choosing one lock for all services is difficult.'
    },
    {
        setup: 'A teammate says condition variable deadlocks are a rare corner case next to lock-order deadlocks.',
        question: 'How did the authors of a 12-program Java study rate them?',
        a: 'Much rarer overall',
        b: 'Only in old code',
        c: 'No less widespread',
        e: 'Only on one JVM',
        mmr: 100,
        tags: ['Locks & Deadlock', 'Known Condition Deadlocks'],
        explanation: 'A dynamic analysis that models wait, notify and lock operations found 13 known and four new deadlocks in 12 real Java programs. Its authors describe deadlocks that involve condition variables as no less widespread than lock-only ones. That is their judgment from one Java study, not a count across programs.'
    },
    {
        setup: 'Your lock-free list runs on a garbage-collected runtime, such as the JVM, instead of in C or C++.',
        question: 'Which reclamation risk does the garbage collector remove?',
        a: 'Lost updates',
        b: 'Data races',
        c: 'A use-after-free',
        e: 'Lock contention',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Garbage Collected Reclamation'],
        explanation: 'In C and C++, a lock-free structure that frees a removed node at once risks a use-after-free, because another thread can still read it. A garbage-collected runtime frees the node only when no thread holds it, which removes that risk.'
    },
    {
        setup: 'Systematic litmus tests found a rare error in the memory barriers of IBM Power 5 processors.',
        question: 'Why can it not show how often hardware errata occur?',
        a: 'No error was found',
        b: 'Only simulators ran',
        c: 'One processor family',
        e: 'Only x86 was tested',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Errata Evidence Limit'],
        explanation: 'Litmus tests on real Power hardware found a rare barrier error in Power 5, and IBM provided a workaround. The tests covered one processor family, so they do not show how often hardware errata occur in general.'
    },
    {
        setup: 'In 58 real bugs, concurrent code broke after a move from x86 to a weaker memory model. About 41 percent were object lifecycle ordering violations.',
        question: 'What did those lifecycle bugs often lead to?',
        a: 'Compile failures',
        b: 'Disk corruption',
        c: 'Use-after-free errors',
        e: 'Lock convoys',
        mmr: 100,
        tags: ['Memory Model & Lock-Free', 'Lifecycle Bug Effects'],
        explanation: 'About 41 percent of 58 real cross-architecture bugs were object lifecycle ordering violations, often with use-after-free. Code that works on x86 can fail on a weaker memory model in more ways than instruction reordering.'
    },
    {
        setup: 'A race detector found more than 2,000 Go data races in six months of testing.',
        question: 'What limits how far that race count reaches?',
        a: 'Only toy programs',
        b: 'Only one service',
        c: 'One company\'s code',
        e: 'Only student code',
        mmr: 100,
        tags: ['Async & Message Passing', 'Go Race Count Scope'],
        explanation: 'The detector ran on 46 million lines of Go and 2,100 services at one company. The count shows that Go code still races on shared memory. It does not give a rate for other companies.'
    },
    {
        setup: 'A large Go monorepo held hundreds of goroutine leaks, goroutines blocked forever on channels. Teams fixed some of them.',
        question: 'How much less memory did some fixed services use?',
        a: 'No less',
        b: 'About 1 percent',
        c: 'Up to 9.2x',
        e: 'About 100x',
        mmr: 100,
        tags: ['Async & Message Passing', 'Leak Memory Savings'],
        explanation: 'In one industrial Go monorepo of about 75 million lines, fixed goroutine leaks gave up to 9.2x less memory and up to 34 percent speedup in some services. Leaked goroutines hold memory until the process ends.'
    },
    {
        setup: 'Sixteen industrial papers over a decade report what TLA+ model checking did for their teams.',
        question: 'What kind of evidence backs the benefits they report?',
        a: 'Controlled experiments',
        b: 'Bug database counts',
        c: 'Practitioner self-reports',
        e: 'Randomized trials',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'TLA+ Evidence Kind'],
        explanation: 'The benefits of TLA+ in 16 industrial papers are self-reported by practitioners. No paper measured them against a control group. The papers say that TLA+ finds subtle bugs, and that a steep learning curve hinders adoption.'
    },
    {
        setup: 'SECT is a kernel fuzzer that tracks thread interleavings, unlike a general coverage-guided fuzzer.',
        question: 'How much faster did SECT expose bugs?',
        a: 'No faster',
        b: 'About 10 percent',
        c: 'About 11x',
        e: 'About 1,000x',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Interleaving Fuzzer Speed'],
        explanation: 'SECT gave an 11.4x speed-up in bug exposure and found 8 new kernel bugs. General coverage-guided fuzzers ignore thread interleavings and miss bugs that depend on them. The tool authors measured the results.'
    },
    {
        setup: 'Researchers read 11,860 bug reports from five open-source projects and picked out the concurrency bugs.',
        question: 'What share of the reports were concurrency bugs?',
        a: 'About 30 percent',
        b: 'About half',
        c: 'About 3 percent',
        e: 'About 80 percent',
        mmr: 100,
        tags: ['Testing Concurrent Code', 'Concurrency Bug Share'],
        explanation: 'Of 11,860 bug reports from five open-source projects, 351 were concurrency bugs, about 3 percent. They differed from other bugs in severity and fixing time, but they were about as reproducible from their reports.'
    },
    {
        setup: 'Modest oversubscription raised system throughput when parallel jobs shared one machine.',
        question: 'Which workloads does that oversubscription result cover?',
        a: 'Web request servers',
        b: 'Mobile phone apps',
        c: 'HPC parallel jobs',
        e: 'Browser scripts',
        mmr: 100,
        tags: ['Performance & Scaling', 'Oversubscription Scope'],
        explanation: 'The result comes from NAS Parallel Benchmarks in MPI, OpenMP and UPC, where modest oversubscription raised system throughput by 27 percent. These are HPC workloads, not request-serving services.'
    },
    {
        setup: 'Memcached did not scale on a 48-thread AMD machine because of its locks. Researchers gave it a faster lock.',
        question: 'What speedup did Memcached gain from the faster lock?',
        a: 'No change',
        b: 'A slowdown',
        c: 'Up to 2.5x',
        e: 'Up to 100x',
        mmr: 100,
        tags: ['Performance & Scaling', 'Memcached Lock Gain'],
        explanation: 'On a 48-thread machine, 8 of 18 benchmark applications did not scale because of locks. A faster lock gave up to 2.5x on Memcached and 11.6x on Berkeley DB. On a 128-thread SPARC machine, only three applications benefited.'
    },
    {
        setup: 'A Python service used a queue-depth autoscaler to size its thread pool. The best pool size was 32 threads.',
        question: 'Where did that autoscaler settle?',
        a: 'Exactly 32 threads',
        b: 'About 8 threads',
        c: 'Around 254 threads',
        e: 'One thread',
        mmr: 100,
        tags: ['Performance & Scaling', 'Autoscaler Overshoot'],
        explanation: 'The queue-depth autoscaler settled at 254 threads and gave lower throughput than the optimum of 32. At 2,048 threads, the pool lost 40.2 percent of peak throughput. The Python result involves the global interpreter lock.'
    },
    {
        setup: 'False sharing is threads writing different variables on one cache line. Removing it gave large speedups in some programs.',
        question: 'Which programs showed those large false sharing gains?',
        a: 'Mature production services',
        b: 'Single-threaded programs',
        c: 'Benchmark programs',
        e: 'Every threaded program',
        mmr: 100,
        tags: ['Performance & Scaling', 'False Sharing Scope'],
        explanation: 'The 12x to 16x speedups come from benchmark and research programs, where false sharing slowed threads by up to an order of magnitude. Mature programs often pad their data against false sharing already, so they rarely show such gains.'
    },
];
exports.default = concurrentNoviceQuestions;
